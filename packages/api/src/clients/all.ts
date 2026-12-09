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

/** Creates the client of every API on one transport. */
export function createClients(transport: Transport): APIClient {
  return {
    agent: createAgentClient(transport),
    authoring: createAuthoringClient(transport),
    content: createContentClient(transport),
    contentTransfer: createContentTransferClient(transport),
    pages: createPagesClient(transport),
    search: createSearchClient(transport),
    sites: createSitesClient(transport),
    skills: createSkillsClient(transport),
  };
}
