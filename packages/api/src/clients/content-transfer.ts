import { createClientFor, type APIClientOf } from '../create-client';
import * as operations from '../content-transfer/sdk.gen';
import type { Transport } from '../transport/types';

export * from '../content-transfer/types.gen';

/** The client of the Content Transfer API: a method per operation. */
export type ContentTransferClient = APIClientOf<typeof operations>;

/**
 * Creates a client of the Content Transfer API.
 *
 * @param transport - Sends the requests: `hostTransport(client)` in an app that runs in a
 * Sitecore host, `httpTransport(options)` on a server
 */
export const createContentTransferClient = (transport: Transport): ContentTransferClient =>
  createClientFor('content-transfer', 'contentTransfer', operations, transport);
