import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';

/**
 * Marks SDK errors, so they can be recognised across bundled copies of the SDK, where
 * `instanceof` fails. Core sets it on `CoreError`; the value names the class.
 */
const ERROR_BRAND = Symbol.for('sitecore.mkp.error');

/**
 * The statuses a call may succeed on when it is sent again: the API is busy or briefly away.
 */
export const RETRYABLE_STATUSES: readonly number[] = [429, 502, 503, 504];

/** The response headers a request ID is read from, in this order. */
const REQUEST_ID_HEADERS = ['x-request-id', 'x-correlation-id', 'request-id', 'traceparent'];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** What the API said went wrong, when its error body has a field for it. */
function reasonIn(body: unknown): string | undefined {
  if (typeof body === 'string') return body.length > 0 && body.length <= 200 ? body : undefined;
  if (!isRecord(body)) return undefined;
  for (const field of ['detail', 'title', 'message', 'error']) {
    const value = body[field];
    if (typeof value === 'string' && value.length > 0) return value;
  }
  return undefined;
}

function requestIdOf(response: Response, body: unknown): string | undefined {
  for (const name of REQUEST_ID_HEADERS) {
    const value = response.headers.get(name);
    if (value) return value;
  }
  // Sitecore APIs that answer with problem details put the trace ID in the body.
  return isRecord(body) && typeof body.traceId === 'string' ? body.traceId : undefined;
}

function suggestionFor(status: number): string {
  switch (status) {
    case 400:
    case 422:
      return 'The API refused the parameters of the call. `body` says which one and why.';
    case 401:
      return 'The access token was missing, expired or not accepted. In a Sitecore host, check that the user is still signed in. On a server, check what getAccessToken returns.';
    case 403:
      return 'The user or the app may not do this. Check the permissions of the app, and that `sitecoreContextId` belongs to a tenant the app is installed in.';
    case 404:
      return 'Nothing was found for these parameters. Check the IDs and `sitecoreContextId`.';
    case 409:
      return 'The call conflicts with the current state of the resource. Read it again and retry.';
    case 429:
      return 'Too many requests. Wait, then try again; the `Retry-After` header of `response` says how long.';
    default:
      return status >= 500
        ? 'The API failed or is not available. Try again later, and report it with `requestId` if it keeps happening.'
        : 'The status and `body` say what the API refused.';
  }
}

/**
 * A Sitecore API answered a call with an HTTP error status.
 *
 * It is a `CoreError` with the code `API_ERROR`, so code that handles SDK errors handles it too.
 * Use {@link isAPIError} to recognise it.
 *
 * @example
 * ```ts
 * try {
 *   await api.sites.retrieveSite({ path: { siteId } });
 * } catch (error) {
 *   if (isAPIError(error) && error.status === 404) return undefined;
 *   throw error;
 * }
 * ```
 */
export class APIError extends CoreError {
  /** The HTTP status of the response. */
  readonly status: number;
  /** The operation that failed, such as `sites.listSites`. */
  readonly operation: string;
  /** The body of the response: parsed when it is JSON, the text otherwise. */
  readonly body: unknown;
  /** The ID of the request, from the response, when the API sent one. Quote it in a support request. */
  declare readonly requestId?: string;
  /** Whether the same call may succeed when it is sent again: `true` for 429, 502, 503 and 504. */
  readonly retryable: boolean;
  /** The response, for its headers. Its body has been read: it is in `body`. */
  declare readonly response: Response;

  /**
   * @param operation - The operation that failed, such as `sites.listSites`
   * @param response - The response of the API
   * @param body - The body of the response, already read
   */
  constructor(operation: string, response: Response, body: unknown) {
    const reason = reasonIn(body);
    const status = `${response.status}${response.statusText ? ` ${response.statusText}` : ''}`;
    super(
      ErrorCode.API_ERROR,
      `${operation} failed with ${status}${reason ? `: ${reason}` : ''}`,
      body,
      {
        action: operation,
        suggestion: suggestionFor(response.status),
      },
    );
    this.name = 'APIError';
    this.status = response.status;
    this.operation = operation;
    this.body = body;
    const requestId = requestIdOf(response, body);
    if (requestId !== undefined) this.requestId = requestId;
    this.retryable = RETRYABLE_STATUSES.includes(response.status);
    // Not enumerable, so logging or cloning the error does not drag the response along.
    Object.defineProperty(this, 'response', { value: response, enumerable: false });
  }
}

// On the prototype, like the brand of CoreError, so it never shows up in logs or clones. Set
// outside the class, so the declaration files of the entry points don't each declare the symbol:
// two declarations would make the `APIError` of one entry point a different type from another's.
Object.defineProperty(APIError.prototype, ERROR_BRAND, { value: 'APIError' });

/**
 * Whether a value is an {@link APIError}. Unlike `instanceof APIError`, it also recognises one
 * created by another copy of the package in the same page or process.
 */
export function isAPIError(error: unknown): error is APIError {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as Record<PropertyKey, unknown>)[ERROR_BRAND] === 'APIError'
  );
}

/**
 * The error of a call that got no answer in time. It is the error the client SDK raises for a
 * host request that times out, with the name of the operation instead of the host action.
 */
export function timeoutError(operation: string, timeoutMs: number | undefined): CoreError {
  const after = timeoutMs !== undefined ? ` after ${timeoutMs} ms` : '';
  return new CoreError(
    ErrorCode.TIMEOUT,
    `Request "${operation}" timed out${after}`,
    { action: operation, ...(timeoutMs !== undefined ? { timeoutMs } : {}) },
    {
      action: operation,
      suggestion:
        'The API did not answer in time. For a slow operation, raise `timeoutMs` of the call or the `timeout` the client was created with.',
    },
  );
}
