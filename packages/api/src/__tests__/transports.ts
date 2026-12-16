import { vi } from 'vitest';

import { createClients, type APIClient } from '../clients/all';
import { hostTransport, type HostClient } from '../transport/host';
import { httpTransport, type HttpTransportOptions } from '../transport/http';
import type { Transport } from '../transport/types';

type Respond = (request: Request) => Response | Promise<Response>;

/**
 * An API client on one of the two transports, with the requests it sent. The tests of the client
 * shape run against both.
 */
export interface Setup {
  api: APIClient;
  transport: Transport;
  /** Every request that left the transport, oldest first. */
  requests: Request[];
  /** The last request that left the transport. */
  sent(): Request;
  /** Sets what the other side answers from now on. */
  respondWith(respond: Respond): void;
}

const ok: Respond = () => Response.json({});

/**
 * The host transport on a fake of the client SDK's request path: `fetch(request, options)`,
 * which in the client SDK sends the request to the host as `host.request`.
 */
export function throughHost(): Setup & {
  client: HostClient;
  fetch: ReturnType<typeof vi.fn<HostClient['fetch']>>;
} {
  let respond = ok;
  const requests: Request[] = [];
  const fetch = vi.fn<HostClient['fetch']>(async (request) => {
    requests.push(request);
    return respond(request);
  });
  const client: HostClient = { fetch };
  const transport = hostTransport(client);
  return {
    api: createClients(transport),
    transport,
    client,
    fetch,
    requests,
    sent: () => requests[requests.length - 1],
    respondWith: (next) => {
      respond = next;
    },
  };
}

/**
 * The HTTP transport on a fake `fetch`, which stands in for the Edge Platform. Tests that use it
 * call `vi.unstubAllGlobals()` when they are done.
 */
export function overHttp(options: Partial<HttpTransportOptions> = {}): Setup & {
  fetch: ReturnType<typeof vi.fn<(request: Request) => Promise<Response>>>;
} {
  let respond = ok;
  const requests: Request[] = [];
  const fetch = vi.fn(async (request: Request) => {
    requests.push(request);
    return respond(request);
  });
  vi.stubGlobal('fetch', fetch);
  // No retries unless a test asks for them, so a 503 rejects at once in the tests of results.
  const transport = httpTransport({
    getAccessToken: () => 'app-token',
    retry: { retries: 0 },
    ...options,
  });
  return {
    api: createClients(transport),
    transport,
    fetch,
    requests,
    sent: () => requests[requests.length - 1],
    respondWith: (next) => {
      respond = next;
    },
  };
}

/** The part of a request URL that is the same on both transports. */
export const pathOf = (request: Request): string => {
  const url = new URL(request.url);
  return url.pathname + url.search;
};
