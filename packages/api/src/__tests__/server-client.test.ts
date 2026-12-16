// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorCode } from '@sitecore-marketplace-sdk/core';

import { createAPIServerClient } from '../server';
import { isAPIError } from '../errors';
import { createSitesClient } from '../clients/sites';

import { overHttp } from './transports';

// Calls through, so a test can see when the client of an API is created.
vi.mock('../clients/sites', async (importOriginal) => {
  const original = await importOriginal<typeof import('../clients/sites')>();
  return { ...original, createSitesClient: vi.fn(original.createSitesClient) };
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

/** Answers with each status in turn, then 200. */
const statuses =
  (...list: (number | [number, Record<string, string>])[]) =>
  () => {
    const next = list.shift();
    if (next === undefined) return Response.json({ data: [] });
    const [status, headers] = Array.isArray(next) ? next : [next, {}];
    return Response.json({ title: `status ${status}` }, { status, headers });
  };

describe('the server client options', () => {
  it('sends to the base URL the app sets, and reads no environment variable', async () => {
    vi.stubEnv('EDGE_PLATFORM_PROXY_URL', 'https://from-the-environment.example');
    const byDefault = overHttp();
    await byDefault.api.sites.listSites();
    const custom = overHttp({ baseUrl: 'https://edge.example.com/' });
    await custom.api.sites.listSites();

    expect(byDefault.sent().url).toBe(
      'https://edge-platform.sitecorecloud.io/authoring/api/v1/sites',
    );
    expect(custom.sent().url).toBe('https://edge.example.com/authoring/api/v1/sites');
  });

  it('sends with the fetch the app passes, not the global one', async () => {
    const global = vi.fn();
    vi.stubGlobal('fetch', global);
    const fetch = vi.fn(async (_request: Request) => Response.json({ data: ['site'] }));
    const api = createAPIServerClient({ getAccessToken: () => 't', fetch });

    await expect(api.sites.listSites()).resolves.toEqual({ data: ['site'] });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(global).not.toHaveBeenCalled();
  });

  it('puts the headers of the app over the SDK defaults, and those of a call over both', async () => {
    const { api, sent } = overHttp({
      headers: {
        'x-correlation-id': 'c-1',
        'sc-resource': 'custom',
        'x-tenant': 'from-the-client',
      },
    });

    await api.sites.listSites({ headers: { 'x-tenant': 'from-the-call' } });

    expect(sent().headers.get('x-correlation-id')).toBe('c-1');
    expect(sent().headers.get('sc-resource')).toBe('custom');
    expect(sent().headers.get('x-tenant')).toBe('from-the-call');
  });

  it('keeps its own auth headers, whatever the app or the call sets', async () => {
    const { api, sent } = overHttp({
      getAccessToken: () => 'app-token',
      headers: { authorization: 'Bearer other', 'SC-Marketplace-Auth': 'other/v1' },
    });

    await api.sites.listSites({
      headers: { Authorization: 'Bearer from-the-call', 'sc-marketplace-auth': 'x' },
    });

    expect(sent().headers.get('Authorization')).toBe('Bearer app-token');
    expect(sent().headers.get('sc-marketplace-auth')).toBe('interactive/v1');
  });

  it('logs each request when debug is on, without the token', async () => {
    const logger = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
    const quiet = overHttp({ logger });
    await quiet.api.sites.listSites();
    expect(logger.debug).not.toHaveBeenCalled();

    const verbose = overHttp({ logger, debug: true, getAccessToken: () => 'secret-token' });
    await verbose.api.sites.listSites();

    expect(logger.debug).toHaveBeenCalledWith(
      '[api] sites.listSites: GET https://edge-platform.sitecorecloud.io/authoring/api/v1/sites answered 200',
    );
    expect(JSON.stringify(logger.debug.mock.calls)).not.toContain('secret-token');
  });

  it('creates the client of an API the first time the app uses it, and keeps it', () => {
    vi.mocked(createSitesClient).mockClear();
    const { api } = overHttp();

    expect(Object.keys(api)).toEqual([
      'agent',
      'authoring',
      'content',
      'contentTransfer',
      'pages',
      'search',
      'sites',
      'skills',
    ]);
    expect(createSitesClient).not.toHaveBeenCalled();
    expect(api.sites).toBe(api.sites);
    expect(createSitesClient).toHaveBeenCalledOnce();
  });
});

describe('after a 401', () => {
  it('asks for a new token and sends the request once more', async () => {
    const getAccessToken = vi.fn((request?: { forceRefresh?: boolean }) =>
      request?.forceRefresh ? 'new-token' : 'old-token',
    );
    const { api, requests, respondWith } = overHttp({ getAccessToken });
    respondWith(statuses(401));

    await expect(api.sites.listSites()).resolves.toEqual({ data: [] });

    expect(getAccessToken.mock.calls).toEqual([[], [{ forceRefresh: true }]]);
    expect(requests.map((request) => request.headers.get('Authorization'))).toEqual([
      'Bearer old-token',
      'Bearer new-token',
    ]);
  });

  it('sends the same body again, also for a POST', async () => {
    const { api, requests, respondWith } = overHttp();
    respondWith(statuses(401));

    await api.sites.createSite({ body: { name: 'one' } } as never);

    expect(requests.map((request) => request.method)).toEqual(['POST', 'POST']);
    expect(await Promise.all(requests.map((request) => request.json()))).toEqual([
      { name: 'one' },
      { name: 'one' },
    ]);
  });

  it('rejects with the APIError when the new token gets a 401 too', async () => {
    const { api, requests, respondWith } = overHttp();
    respondWith(statuses(401, 401));

    const error = await api.sites.listSites().catch((reason: unknown) => reason);

    expect(isAPIError(error) && error.status).toBe(401);
    expect(requests).toHaveLength(2);
  });
});

describe('retries', () => {
  it('sends a GET again after 429, 502, 503 or 504, twice at most, waiting longer each time', async () => {
    vi.useFakeTimers();
    const { api, requests, respondWith } = overHttp({ retry: undefined });
    respondWith(statuses(503, 502));

    const call = api.sites.listSites();
    await vi.advanceTimersByTimeAsync(499);
    expect(requests).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(requests).toHaveLength(2);
    await vi.advanceTimersByTimeAsync(1000);

    await expect(call).resolves.toEqual({ data: [] });
    expect(requests).toHaveLength(3);
  });

  it('rejects with the last APIError when the retries run out', async () => {
    vi.useFakeTimers();
    const { api, requests, respondWith } = overHttp({ retry: undefined });
    respondWith(statuses(429, 429, 429));

    const call = api.sites.listSites().catch((reason: unknown) => reason);
    await vi.advanceTimersByTimeAsync(1500);

    const error = await call;
    expect(isAPIError(error) && error.status).toBe(429);
    expect(requests).toHaveLength(3);
  });

  it('waits as long as Retry-After asks, in seconds or until a date', async () => {
    vi.useFakeTimers({ now: new Date('2026-12-09T10:00:00Z') });
    const { api, requests, respondWith } = overHttp({ retry: { retries: 2 } });
    respondWith(
      statuses(
        [429, { 'Retry-After': '3' }],
        [503, { 'Retry-After': 'Wed, 09 Dec 2026 10:00:08 GMT' }],
      ),
    );

    const call = api.sites.listSites();
    await vi.advanceTimersByTimeAsync(2999);
    expect(requests).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(requests).toHaveLength(2);
    // The date is 8 seconds after the start, 5 seconds after the second request.
    await vi.advanceTimersByTimeAsync(4999);
    expect(requests).toHaveLength(2);
    await vi.advanceTimersByTimeAsync(1);

    await expect(call).resolves.toEqual({ data: [] });
    expect(requests).toHaveLength(3);
  });

  it('rejects at once when Retry-After asks for more than a minute', async () => {
    const { api, requests, respondWith } = overHttp({ retry: { retries: 2 } });
    respondWith(statuses([429, { 'Retry-After': '120' }]));

    const error = await api.sites.listSites().catch((reason: unknown) => reason);

    expect(isAPIError(error) && error.status).toBe(429);
    expect(requests).toHaveLength(1);
  });

  it('never sends a POST again for a retryable status', async () => {
    const { api, requests, respondWith } = overHttp({ retry: { retries: 2 } });
    respondWith(statuses(503));

    const error = await api.sites
      .createSite({ body: { name: 'one' } } as never)
      .catch((reason: unknown) => reason);

    expect(isAPIError(error) && error.status).toBe(503);
    expect(requests).toHaveLength(1);
  });

  it('sends a PUT or a DELETE again, a PUT with its body, but not a PATCH', async () => {
    vi.useFakeTimers();
    const { api, requests, respondWith } = overHttp({ retry: { retries: 1 } });
    respondWith(statuses(503));
    const put = api.agent.contentUpdateContent({
      path: { itemId: 'c-1' },
      body: { name: 'two' },
    } as never);
    await vi.advanceTimersByTimeAsync(500);
    await put;
    respondWith(statuses(503));
    const remove = api.sites.deleteSite({ path: { siteId: 's-1' } });
    await vi.advanceTimersByTimeAsync(500);
    await remove;
    respondWith(statuses(503));
    await api.sites
      .updateSite({ path: { siteId: 's-1' }, body: {} } as never)
      .catch(() => undefined);

    expect(requests.map((request) => request.method)).toEqual([
      'PUT',
      'PUT',
      'DELETE',
      'DELETE',
      'PATCH',
    ]);
    expect(await Promise.all(requests.slice(0, 2).map((request) => request.json()))).toEqual([
      { name: 'two' },
      { name: 'two' },
    ]);
  });

  it('retries only the statuses the app lists, and none with retries: 0', async () => {
    const listed = overHttp({ retry: { retries: 1, on: [500] } });
    listed.respondWith(statuses(500));
    await listed.api.sites.listSites();
    expect(listed.requests).toHaveLength(2);

    const unlisted = overHttp({ retry: { retries: 1, on: [500] } });
    unlisted.respondWith(statuses(503));
    await unlisted.api.sites.listSites().catch(() => undefined);
    expect(unlisted.requests).toHaveLength(1);

    const off = overHttp({ retry: { retries: 0 } });
    off.respondWith(statuses(503));
    await off.api.sites.listSites().catch(() => undefined);
    expect(off.requests).toHaveLength(1);
  });

  it('stops waiting when the app aborts the call', async () => {
    const { api, requests, respondWith } = overHttp({ retry: { retries: 2 } });
    respondWith(statuses([503, { 'Retry-After': '30' }]));
    const controller = new AbortController();

    const call = api.sites.listSites({ signal: controller.signal });
    await vi.waitFor(() => expect(requests).toHaveLength(1));
    controller.abort(new Error('the user left'));

    await expect(call).rejects.toThrow('the user left');
    expect(requests).toHaveLength(1);
  });

  it('applies the time limit to each attempt', async () => {
    vi.useFakeTimers();
    const { api, requests, respondWith } = overHttp({ timeout: 1000, retry: { retries: 1 } });
    respondWith(async (request) => {
      if (requests.length === 1) {
        // The first attempt takes most of the time limit, then asks to be sent again at once.
        await new Promise((resolve) => setTimeout(resolve, 800));
        return Response.json({}, { status: 503, headers: { 'Retry-After': '0' } });
      }
      return new Promise((_resolve, reject) =>
        request.signal.addEventListener('abort', () => reject(request.signal.reason), {
          once: true,
        }),
      );
    });

    let settled = false;
    const call = api.sites
      .listSites()
      .catch((reason: unknown) => reason)
      .finally(() => {
        settled = true;
      });
    // One time limit for the whole call would end it at 1000 ms. The second attempt starts at
    // 800 ms with its own, so the call is still waiting at 1700 ms.
    await vi.advanceTimersByTimeAsync(1700);
    expect(requests).toHaveLength(2);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(200);

    expect(await call).toMatchObject({ code: ErrorCode.TIMEOUT, details: { timeoutMs: 1000 } });
  });
});
