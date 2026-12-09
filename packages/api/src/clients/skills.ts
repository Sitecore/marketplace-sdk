import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../skills/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../skills/types.gen';

/** The client of the AI skills API: a method per operation. */
export type SkillsClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the AI skills API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createSkillsClient = (transport: Transport): SkillsClient =>
  createClientFor('skills', 'skills', operations, transport);
