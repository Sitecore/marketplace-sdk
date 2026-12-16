import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../pages/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../pages/types.gen';

/** The client of the Pages API: a method per operation. */
export type PagesClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Pages API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createPagesClient = (transport: Transport): PagesClient =>
  createClientFor('pages', 'pages', operations, transport);
