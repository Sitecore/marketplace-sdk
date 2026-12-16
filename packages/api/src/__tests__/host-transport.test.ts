import { describe, expect, it, vi } from 'vitest';

import { createAPIClient } from '../index';
import { hostTransport, type HostClient } from '../transport/host';
import { throughHost } from './transports';

describe('the host transport', () => {
  it('sends the request through the fetch() of the client SDK', async () => {
    const { api, fetch } = throughHost();

    await api.sites.listSites({ query: { sitecoreContextId: 'ctx-1' } });

    expect(fetch).toHaveBeenCalledTimes(1);
    const [request] = fetch.mock.calls[0];
    expect(request).toBeInstanceOf(Request);
    // The client SDK sends only the path and the query to the host. The origin is a placeholder.
    expect(request.url).toBe('https://example.com/authoring/api/v1/sites?sitecoreContextId=ctx-1');
  });

  it('sends no access token and none of the Edge Platform headers: the host adds them', async () => {
    const { api, sent } = throughHost();

    await api.sites.listSites();
    await api.authoring.graphql({ body: { query: '{ sites { name } }' } });

    for (const name of ['Authorization', 'sc-resource', 'sc-marketplace-auth']) {
      expect(sent().headers.has(name), name).toBe(false);
    }
  });

  it('gives the time limit of a call to the client SDK', async () => {
    const { api, fetch } = throughHost();

    await api.sites.listSites({ timeoutMs: 5000 });

    expect(fetch.mock.calls[0][1]).toEqual({ timeoutMs: 5000 });
  });

  it('leaves the time limit to the client SDK when the call sets none', async () => {
    const { api, fetch } = throughHost();

    await api.sites.listSites();

    expect(fetch.mock.calls[0]).toHaveLength(1);
  });

  // The client SDK sends the request to the host in a message, and the signal does not go with it.
  it('stops waiting when the app aborts the call, though the client SDK ignores the signal', async () => {
    const { api, fetch, respondWith } = throughHost();
    respondWith(() => new Promise<Response>(() => undefined));
    const controller = new AbortController();

    const call = api.sites.listSites({ signal: controller.signal });
    // Abort once the request is with the client SDK, not before.
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
    controller.abort(new Error('the user left the page'));

    await expect(call).rejects.toThrow('the user left the page');
  });

  it('rejects with what the client SDK rejected with', async () => {
    const failure = new Error('host.request is not supported here');
    const client: HostClient = { fetch: () => Promise.reject(failure) };

    await expect(createAPIClient(client).sites.listSites()).rejects.toBe(failure);
  });

  // A client SDK before 1.0 has no public fetch(). Without this check the first API call would
  // fail with "client.fetch is not a function".
  it.each([
    ['a client SDK without fetch()', { _fetch: async () => new Response() }],
    ['nothing', undefined],
  ])('refuses %s when it is created, and says what to pass', (_what, client) => {
    const create = () => hostTransport(client as unknown as HostClient);

    expect(create).toThrow(/needs a ClientSDK that has fetch\(\)/);
    expect(create).toThrow(
      expect.objectContaining({
        code: 'INITIALIZATION_ERROR',
        suggestion: expect.stringContaining('@sitecore-marketplace-sdk/client 1.0'),
      }),
    );
    expect(() => createAPIClient(client as unknown as HostClient)).toThrow(
      /needs a ClientSDK that has fetch\(\)/,
    );
  });
});
