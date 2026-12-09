import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../search/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../search/types.gen';

/** The client of the Search API: a method per operation. */
export type SearchClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Search API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createSearchClient = (transport: Transport): SearchClient =>
  createClientFor('search', 'search', operations, transport);
