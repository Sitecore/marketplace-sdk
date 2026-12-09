import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';

import { timeoutError } from '../errors';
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

const DEFAULT_TIMEOUT_MS = 30000;

/**
 * Options of the HTTP transport.
 */
export interface HttpTransportOptions {
  /**
   * Returns the access token to send. It is called for every request, so the app decides which
   * user, organization and tenant the request is for, and how long a token is reused.
   */
  getAccessToken: () => Promise<string> | string;
  /**
   * How long a call may take, in milliseconds, unless the call sets `timeoutMs`. 30 seconds by
   * default.
   */
  timeout?: number;
}

/**
 * Sends the request with a time limit, and reads the body within it unless the caller streams it.
 * Rejects with `TIMEOUT` when the limit runs out, with the reason of the app when the app aborted
 * the call, and with `EXECUTION_ERROR` when the request could not be sent.
 */
async function fetchWithTimeout(request: Request, timeoutMs: number, call: TransportCall): Promise<Response> {
  const controller = new AbortController();
  const abort = () => controller.abort(request.signal.reason);
  if (request.signal.aborted) {
    abort();
  } else {
    request.signal.addEventListener('abort', abort, { once: true });
  }
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    const response = await fetch(new Request(request, { signal: controller.signal }));
    if (!call.stream && response.body) {
      await response.clone().arrayBuffer();
    }
    return response;
  } catch (error) {
    if (timedOut) throw timeoutError(call.operation, timeoutMs);
    if (request.signal.aborted) throw request.signal.reason ?? error;
    const reason = error instanceof Error ? error.message : String(error);
    throw new CoreError(ErrorCode.EXECUTION_ERROR, `${call.operation} could not be sent: ${reason}`, error, {
      action: call.operation,
      suggestion: 'No response arrived. Check the network connection of the server, and the URL the client sends to.',
    });
  } finally {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', abort);
  }
}

/** Asks the app for the access token. A failure there is a `TOKEN_ERROR`, not a failed API call. */
async function accessTokenFrom(getAccessToken: HttpTransportOptions['getAccessToken']): Promise<string> {
  try {
    return await getAccessToken();
  } catch (error) {
    throw CoreError.tokenError(error);
  }
}

/**
 * Sends API requests straight to the Edge Platform over HTTP, with an access token the app
 * provides. For code that runs outside a Sitecore host: a server, a route handler, a job.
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
  const { getAccessToken, timeout = DEFAULT_TIMEOUT_MS } = options;

  return {
    baseUrl: EDGE_PLATFORM_URL,
    async send(request, call) {
      const headers = new Headers(request.headers);
      for (const [name, value] of Object.entries(SDK_HEADERS)) headers.set(name, value);
      // A token per request, never kept here: the app knows whose request this is.
      headers.set('Authorization', `Bearer ${await accessTokenFrom(getAccessToken)}`);
      return fetchWithTimeout(new Request(request, { headers }), call.timeoutMs ?? timeout, call);
    },
  };
}
