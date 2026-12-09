import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../sites/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../sites/types.gen';

/** The client of the Sites API: a method per operation. */
export type SitesClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Sites API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createSitesClient = (transport: Transport): SitesClient =>
  createClientFor('sites', 'sites', operations, transport);
