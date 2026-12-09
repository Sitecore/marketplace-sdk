import { CoreError, ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/core';

import { timeoutError } from '../errors';
import type { Transport } from './types';

/**
 * What the host transport needs from the client SDK: `fetch()`, which sends a request through
 * the host. A `ClientSDK` of `@sitecore-marketplace-sdk/client` 1.0 or later has it.
 */
export interface HostClient {
  /**
   * Sends the request through the host, which adds the access token of the user and forwards it
   * to the Edge Platform. Resolves with the response, whatever its HTTP status, and rejects with
   * a `CoreError` when the host does not answer.
   */
  fetch(request: Request, options?: { timeoutMs?: number }): Promise<Response>;
}

/**
 * The host only reads the path, query, method, headers and body of a request, so the origin
 * never leaves the app. This one stands in for it.
 */
const PLACEHOLDER_ORIGIN = 'https://example.com';

/** Settles as `promise` does, or rejects with the reason of the app when it aborts first. */
function untilAborted<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  let stop: () => void = () => undefined;
  const aborted = new Promise<never>((_resolve, reject) => {
    stop = () => reject(signal.reason);
    signal.addEventListener('abort', stop, { once: true });
  });
  return Promise.race([promise, aborted]).finally(() => signal.removeEventListener('abort', stop));
}

/**
 * Sends API requests through the host the app runs in. The host adds the access token of the
 * signed-in user and the headers the Edge Platform needs, so the app handles neither.
 *
 * @param client - The connected `ClientSDK` of the app
 *
 * @example
 * ```ts
 * import { hostTransport } from '@sitecore-marketplace-sdk/api';
 * import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';
 *
 * const sites = createSitesClient(hostTransport(client));
 * ```
 */
export function hostTransport(client: HostClient): Transport {
  if (typeof client?.fetch !== 'function') {
    throw new CoreError(
      ErrorCode.INITIALIZATION_ERROR,
      'The API client needs a ClientSDK that has fetch(), which @sitecore-marketplace-sdk/client has from 1.0.',
      undefined,
      {
        suggestion:
          'Pass the instance that ClientSDK.init() of @sitecore-marketplace-sdk/client 1.0 or later returns. On a server, use createAPIServerClient() from @sitecore-marketplace-sdk/api/server instead.',
      },
    );
  }

  return {
    baseUrl: PLACEHOLDER_ORIGIN,
    async send(request, { operation, timeoutMs }) {
      // The host does not know the signal of the call, so the transport stops waiting itself.
      const { signal } = request;
      signal.throwIfAborted();
      try {
        // Without a limit of its own, the call waits as long as the client's `timeout` allows.
        const sent =
          timeoutMs === undefined ? client.fetch(request) : client.fetch(request, { timeoutMs });
        return await untilAborted(sent, signal);
      } catch (error) {
        // The client SDK names the host action that timed out, `host.request`, which is the same
        // for every API call. The app needs the operation.
        if (isCoreError(error) && error.code === ErrorCode.TIMEOUT) {
          const waited = (error.details as { timeoutMs?: unknown } | undefined)?.timeoutMs;
          throw timeoutError(operation, typeof waited === 'number' ? waited : timeoutMs);
        }
        throw error;
      }
    },
  };
}
