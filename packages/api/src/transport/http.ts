import type { Transport } from './types';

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
 */
async function fetchWithTimeout(request: Request, timeoutMs: number, stream: boolean): Promise<Response> {
  const controller = new AbortController();
  const abort = () => controller.abort(request.signal.reason);
  if (request.signal.aborted) {
    abort();
  } else {
    request.signal.addEventListener('abort', abort, { once: true });
  }
  const timer = setTimeout(() => {
    controller.abort(new DOMException(`Request timed out after ${timeoutMs} ms.`, 'TimeoutError'));
  }, timeoutMs);
  try {
    const response = await fetch(new Request(request, { signal: controller.signal }));
    if (!stream && response.body) {
      await response.clone().arrayBuffer();
    }
    return response;
  } finally {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', abort);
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
    async send(request, { timeoutMs, stream }) {
      const headers = new Headers(request.headers);
      for (const [name, value] of Object.entries(SDK_HEADERS)) headers.set(name, value);
      // A token per request, never kept here: the app knows whose request this is.
      headers.set('Authorization', `Bearer ${await getAccessToken()}`);
      return fetchWithTimeout(new Request(request, { headers }), timeoutMs ?? timeout, stream);
    },
  };
}
