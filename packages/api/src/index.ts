import { createClients, type APIClient } from './clients/all';
import { hostTransport, type HostClient } from './transport/host';

/**
 * Creates the API client of an app that runs in a Sitecore host. Its calls go through the host,
 * which adds the access token of the signed-in user.
 *
 * @param client - The connected `ClientSDK` of the app
 *
 * @example
 * ```ts
 * import { ClientSDK } from '@sitecore-marketplace-sdk/client';
 * import { createAPIClient } from '@sitecore-marketplace-sdk/api';
 *
 * const client = await ClientSDK.init({ target: window.parent });
 * const api = createAPIClient(client);
 * const sites = await api.sites.listSites({ query: { sitecoreContextId } });
 * ```
 */
export function createAPIClient(client: HostClient): APIClient {
  return createClients(hostTransport(client));
}

export { hostTransport };
export { APIError, isAPIError } from './errors';
export { isCoreError } from '@sitecore-marketplace-sdk/core';
export type { HostClient };
export type { RawResult } from './create-client';
export type { APIClient } from './clients/all';
export type { AgentClient } from './clients/agent';
export type { AuthoringClient } from './clients/authoring';
export type { ContentClient } from './clients/content';
export type { ContentTransferClient } from './clients/content-transfer';
export type { PagesClient } from './clients/pages';
export type { SearchClient } from './clients/search';
export type { SitesClient } from './clients/sites';
export type { SkillsClient } from './clients/skills';
export type { Transport, TransportCall } from './transport/types';

// The request and response types of each API, one namespace per API:
// Agent, Authoring, Content, ContentTransfer, Pages, Search, Sites and Skills.
export * from './agent/types.gen';
export * from './authoring/types.gen';
export * from './content/types.gen';
export * from './content-transfer/types.gen';
export * from './pages/types.gen';
export * from './search/types.gen';
export * from './sites/types.gen';
export * from './skills/types.gen';
