import { createClients, type APIClient } from './clients/all';
import {
  httpTransport,
  type AccessTokenRequest,
  type HttpTransportOptions,
  type RetryOptions,
} from './transport/http';

/**
 * Creates the API client for code that runs outside a Sitecore host, such as a server or a route
 * handler. Its calls go straight to the Edge Platform with the access token the app provides,
 * and they are the same calls as with `createAPIClient(client)` in the browser.
 *
 * @example
 * ```ts
 * import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';
 *
 * const api = createAPIServerClient({ getAccessToken });
 * const sites = await api.sites.listSites({ query: { sitecoreContextId } });
 * ```
 */
export function createAPIServerClient(options: HttpTransportOptions): APIClient {
  return createClients(httpTransport(options));
}

export { httpTransport };
export { APIError, isAPIError } from './errors';
export { isCoreError } from '@sitecore-marketplace-sdk/core';
export type { AccessTokenRequest, HttpTransportOptions, RetryOptions };
export type { RawResult } from './create-client';
export type { APIClient } from './clients/all';
export type { Transport, TransportCall } from './transport/types';
