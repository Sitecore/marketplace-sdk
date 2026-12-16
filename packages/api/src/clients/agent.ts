import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../agent/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../agent/types.gen';

/** The client of the Agent API: a method per operation. */
export type AgentClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Agent API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createAgentClient = (transport: Transport): AgentClient =>
  createClientFor('agent', 'agent', operations, transport);
