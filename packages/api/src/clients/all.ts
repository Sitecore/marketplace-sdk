import type { Transport } from '../transport/types';
import { createAgentClient, type AgentClient } from './agent';
import { createAuthoringClient, type AuthoringClient } from './authoring';
import { createContentClient, type ContentClient } from './content';
import { createContentTransferClient, type ContentTransferClient } from './content-transfer';
import { createPagesClient, type PagesClient } from './pages';
import { createSearchClient, type SearchClient } from './search';
import { createSitesClient, type SitesClient } from './sites';
import { createSkillsClient, type SkillsClient } from './skills';

/**
 * Every Sitecore API of the package, one property per API. The same in an app that runs in a
 * Sitecore host and on a server.
 */
export interface APIClient {
  /** The Agent API. */
  readonly agent: AgentClient;
  /** The Authoring and Management GraphQL API. */
  readonly authoring: AuthoringClient;
  /** The Experience Edge Preview and Delivery GraphQL APIs. The Sitecore context ID of a call selects one. */
  readonly content: ContentClient;
  /** The Content Transfer API. */
  readonly contentTransfer: ContentTransferClient;
  /**
   * The Pages API. Not the Pages editor: that is `client.query('pages.context')` and the other
   * `pages.*` keys of the client SDK.
   */
  readonly pages: PagesClient;
  /** The Search API. */
  readonly search: SearchClient;
  /** The Sites API. */
  readonly sites: SitesClient;
  /** The AI skills API. */
  readonly skills: SkillsClient;
}

const factories: { [TName in keyof APIClient]: (transport: Transport) => APIClient[TName] } = {
  agent: createAgentClient,
  authoring: createAuthoringClient,
  content: createContentClient,
  contentTransfer: createContentTransferClient,
  pages: createPagesClient,
  search: createSearchClient,
  sites: createSitesClient,
  skills: createSkillsClient,
};

/**
 * Creates the client of every API on one transport. The client of an API is created the first
 * time the app uses it, and then kept.
 */
export function createClients(transport: Transport): APIClient {
  const api = {} as APIClient;
  for (const name of Object.keys(factories) as (keyof APIClient)[]) {
    let client: APIClient[typeof name] | undefined;
    Object.defineProperty(api, name, {
      enumerable: true,
      get: () => (client ??= factories[name](transport)),
    });
  }
  return api;
}
