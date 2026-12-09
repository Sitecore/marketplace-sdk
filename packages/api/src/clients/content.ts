import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../content/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../content/types.gen';

/** The client of the Experience Edge Preview and Delivery GraphQL APIs: a method per operation. */
export type ContentClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Experience Edge Preview and Delivery GraphQL APIs.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createContentClient = (transport: Transport): ContentClient =>
  createClientFor('content', 'content', operations, transport);
