import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../authoring/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../authoring/types.gen';

/** The client of the Authoring and Management GraphQL API: a method per operation. */
export type AuthoringClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Authoring and Management GraphQL API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createAuthoringClient = (transport: Transport): AuthoringClient =>
  createClientFor('authoring', 'authoring', operations, transport);
