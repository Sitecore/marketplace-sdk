import {
  CoreError,
  ErrorCode,
  createLogger,
  type Logger,
  type LoggerOptions,
} from '@sitecore-marketplace-sdk/core';

import { RETRYABLE_STATUSES, timeoutError } from '../errors';
import type { Transport, TransportCall } from './types';

/**
 * The Edge Platform, which every Sitecore API of this package sits behind.
 */
const EDGE_PLATFORM_URL = 'https://edge-platform.sitecorecloud.io';

/**
 * The headers the Edge Platform needs on a call a Marketplace app makes with its own token.
 */
const SDK_HEADERS = {
  'sc-resource': 'marketplace',
  'sc-marketplace-auth': 'interactive/v1',
} as const;

/** Headers the transport always sets itself: the token, and the kind of token it is. */
const AUTH_HEADERS = ['authorization', 'sc-marketplace-auth'];

const DEFAULT_TIMEOUT_MS = 30000;

/** Methods a server may receive twice without a different outcome, so a retry is safe. */
const IDEMPOTENT_METHODS = ['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE'];

/** The wait before the first retry when the answer has no `Retry-After`. It doubles each time. */
const FIRST_RETRY_DELAY_MS = 500;

/** A longer `Retry-After` than this ends the retries: the call rejects rather than hang. */
const MAX_RETRY_DELAY_MS = 60000;

/** What the transport asks `getAccessToken` for. */
export interface AccessTokenRequest {
  /**
   * `true` after the Edge Platform answered 401 to the token: return a new token, not one the
   * app kept.
   */
  forceRefresh?: boolean;
}

/** When the transport sends a request again. */
export interface RetryOptions {
  /** How many times a request is sent again, at most. 2 by default; 0 turns retries off. */
  retries?: number;
  /** The HTTP statuses that are sent again. 429, 502, 503 and 504 by default. */
  on?: readonly number[];
}

/**
 * Options of the HTTP transport.
 */
export interface HttpTransportOptions extends LoggerOptions {
  /**
   * Returns the access token to send. It is called for every request, so the app decides which
   * user, organization and tenant the request is for, and how long a token is reused. After a
   * 401 it is called once more with `{ forceRefresh: true }`, and the request is sent again.
   */
  getAccessToken: (request?: AccessTokenRequest) => Promise<string> | string;
  /** Where the APIs are. `https://edge-platform.sitecorecloud.io` by default. */
  baseUrl?: string;
  /**
   * How long one attempt of a call may take, in milliseconds, unless the call sets `timeoutMs`.
   * 30 seconds by default.
   */
  timeout?: number;
  /**
   * Sends a request again when the answer is a status that may pass, honouring `Retry-After`.
   * Only for GET, HEAD, OPTIONS, PUT and DELETE, which are safe to send twice.
   */
  retry?: RetryOptions;
  /**
   * Headers to send with every request. They replace the SDK's own headers of the same name,
   * except `Authorization` and `sc-marketplace-auth`, which the transport always sets. A header
   * of a call replaces these.
   */
  headers?: Record<string, string>;
  /** The `fetch` to send with, for example the one of an edge runtime or of a test. */
  fetch?: (request: Request) => Promise<Response>;
}

/**
 * Sends the request with a time limit, and reads the body within it unless the caller streams it.
 * Rejects with `TIMEOUT` when the limit runs out, with the reason of the app when the app aborted
 * the call, and with `EXECUTION_ERROR` when the request could not be sent. A streamed body stays
 * linked to the signal of the call, so the app can still stop it after the headers arrived.
 */
async function fetchWithTimeout(
  send: (request: Request) => Promise<Response>,
  request: Request,
  timeoutMs: number,
  call: TransportCall,
): Promise<Response> {
  const controller = new AbortController();
  const abort = () => controller.abort(request.signal.reason);
  if (request.signal.aborted) {
    abort();
  } else {
    request.signal.addEventListener('abort', abort, { once: true });
  }
  let timedOut = false;
  let streaming = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    const response = await send(new Request(request, { signal: controller.signal }));
    if (!call.stream && response.body) {
      await response.clone().arrayBuffer();
    }
    streaming = call.stream;
    return response;
  } catch (error) {
    if (timedOut) throw timeoutError(call.operation, timeoutMs);
    if (request.signal.aborted) throw request.signal.reason ?? error;
    const reason = error instanceof Error ? error.message : String(error);
    throw new CoreError(
      ErrorCode.EXECUTION_ERROR,
      `${call.operation} could not be sent: ${reason}`,
      error,
      {
        action: call.operation,
        suggestion:
          'No response arrived. Check the network connection of the server, and the URL the client sends to.',
      },
    );
  } finally {
    clearTimeout(timer);
    if (!streaming) request.signal.removeEventListener('abort', abort);
  }
}

/** Asks the app for the access token. A failure there is a `TOKEN_ERROR`, not a failed API call. */
async function accessTokenFrom(
  getAccessToken: HttpTransportOptions['getAccessToken'],
  forceRefresh: boolean,
): Promise<string> {
  try {
    return await (forceRefresh ? getAccessToken({ forceRefresh: true }) : getAccessToken());
  } catch (error) {
    throw CoreError.tokenError(error);
  }
}

/**
 * How long to wait before sending again: what `Retry-After` asks, in seconds or as a date, or a
 * wait that doubles with each attempt. Undefined when the answer asks for too long a wait.
 */
function retryDelay(response: Response, attempt: number): number | undefined {
  const retryAfter = response.headers.get('Retry-After');
  let delay = FIRST_RETRY_DELAY_MS * 2 ** attempt;
  if (retryAfter !== null) {
    const seconds = Number(retryAfter);
    const date = Date.parse(retryAfter);
    if (retryAfter.trim() !== '' && Number.isFinite(seconds)) delay = Math.max(0, seconds * 1000);
    else if (!Number.isNaN(date)) delay = Math.max(0, date - Date.now());
  }
  return delay > MAX_RETRY_DELAY_MS ? undefined : delay;
}

/** Waits, and stops waiting when the app aborts the call. */
function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }
    const stop = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', stop);
      resolve();
    }, ms);
    signal.addEventListener('abort', stop, { once: true });
  });
}

/** Frees an answer the transport does not hand to the caller. */
function discard(response: Response): void {
  response.body?.cancel().catch(() => undefined);
}

/** The headers of a request: the SDK's, then those of the transport, then those of the call. */
function headersFor(request: Request, extra: Record<string, string>, token: string): Headers {
  const headers = new Headers(SDK_HEADERS);
  for (const [name, value] of Object.entries(extra)) {
    if (!AUTH_HEADERS.includes(name.toLowerCase())) headers.set(name, value);
  }
  request.headers.forEach((value, name) => {
    if (!AUTH_HEADERS.includes(name)) headers.set(name, value);
  });
  headers.set('Authorization', `Bearer ${token}`);
  return headers;
}

/**
 * Sends API requests straight to the Edge Platform over HTTP, with an access token the app
 * provides. For code that runs outside a Sitecore host: a server, a route handler, a job, an
 * edge function. It reads no environment variables and keeps no token.
 *
 * @example
 * ```ts
 * import { httpTransport } from '@sitecore-marketplace-sdk/api/server';
 * import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';
 *
 * const sites = createSitesClient(httpTransport({ getAccessToken }));
 * ```
 */
export function httpTransport(options: HttpTransportOptions): Transport {
  const { getAccessToken, timeout = DEFAULT_TIMEOUT_MS, retry = {}, headers = {} } = options;
  const { retries = 2, on = RETRYABLE_STATUSES } = retry;
  const send = options.fetch ?? ((request: Request) => fetch(request));
  const logger: Logger = createLogger({ debug: options.debug, logger: options.logger });

  return {
    baseUrl: (options.baseUrl ?? EDGE_PLATFORM_URL).replace(/\/+$/, ''),
    async send(request, call) {
      // A call the app aborted already asks for no token and sends nothing.
      request.signal.throwIfAborted();
      const timeoutMs = call.timeoutMs ?? timeout;
      const maxRetries = IDEMPOTENT_METHODS.includes(request.method) ? retries : 0;
      let attempt = 0;
      let refreshed = false;
      let forceRefresh = false;
      for (;;) {
        // A token per request, never kept here: the app knows whose request this is.
        const token = await accessTokenFrom(getAccessToken, forceRefresh);
        forceRefresh = false;
        // A copy, so the body is still there if the request goes again.
        const copy = request.clone();
        const response = await fetchWithTimeout(
          send,
          new Request(copy, { headers: headersFor(copy, headers, token) }),
          timeoutMs,
          call,
        );
        logger.debug(
          `[api] ${call.operation}: ${request.method} ${request.url} answered ${response.status}`,
        );

        if (response.status === 401 && !refreshed) {
          refreshed = true;
          forceRefresh = true;
          discard(response);
          logger.debug(`[api] ${call.operation}: sending again with a new access token`);
          continue;
        }
        if (attempt < maxRetries && on.includes(response.status)) {
          const delay = retryDelay(response, attempt);
          if (delay !== undefined) {
            attempt += 1;
            discard(response);
            logger.debug(
              `[api] ${call.operation}: retry ${attempt} of ${maxRetries} in ${delay} ms`,
            );
            await wait(delay, request.signal);
            continue;
          }
        }
        return response;
      }
    },
  };
}
