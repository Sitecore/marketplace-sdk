import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';

import type { Transport } from './types';

/**
 * What the host transport needs from the client SDK: `fetch()`, which sends a request through
 * the host. A `ClientSDK` of `@sitecore-marketplace-sdk/client` 1.0 or later has it.
 */
export interface HostClient {
  /**
   * Sends the request through the host, which adds the access token of the user and forwards it
   * to the Edge Platform. Resolves with the response, whatever its HTTP status.
   */
  fetch(request: Request, options?: { timeoutMs?: number }): Promise<Response>;
}

/**
 * The host only reads the path, query, method, headers and body of a request, so the origin
 * never leaves the app. This one stands in for it.
 */
const PLACEHOLDER_ORIGIN = 'https://example.com';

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
    send: (request, { timeoutMs }) =>
      // Without a limit of its own, the call waits as long as the client's `timeout` allows.
      timeoutMs === undefined ? client.fetch(request) : client.fetch(request, { timeoutMs }),
  };
}
