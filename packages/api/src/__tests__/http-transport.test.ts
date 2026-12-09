// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';

import { overHttp } from './transports';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** A fetch that never answers, and rejects when the request is aborted. */
const neverAnswers = (request: Request) =>
  new Promise<Response>((_resolve, reject) => {
    if (request.signal.aborted) reject(request.signal.reason);
    request.signal.addEventListener('abort', () => reject(request.signal.reason), { once: true });
  });

describe('the HTTP transport', () => {
  it('sends the request to the Edge Platform', async () => {
    const { api, sent } = overHttp();

    await api.sites.listSites({ query: { sitecoreContextId: 'ctx-1' } });

    expect(sent().url).toBe('https://edge-platform.sitecorecloud.io/authoring/api/v1/sites?sitecoreContextId=ctx-1');
  });

  it('sends the access token of the app and the headers the Edge Platform needs', async () => {
    const { api, sent } = overHttp({ getAccessToken: async () => 'app-token' });

    await api.sites.listSites();

    expect(sent().headers.get('Authorization')).toBe('Bearer app-token');
    expect(sent().headers.get('sc-resource')).toBe('marketplace');
    expect(sent().headers.get('sc-marketplace-auth')).toBe('interactive/v1');
  });

  // The app decides whose token a request carries. A token kept by the SDK would send the token
  // of one user with the request of another.
  it('asks for the access token on every request and keeps none', async () => {
    let user = 0;
    const getAccessToken = vi.fn(() => `token-of-user-${(user += 1)}`);
    const { api, requests } = overHttp({ getAccessToken });

    await api.sites.listSites();
    await api.sites.listSites();
    await api.pages.retrievePage({ path: { pageId: 'p-1' }, query: { site: 's', language: 'en' } });

    expect(getAccessToken).toHaveBeenCalledTimes(3);
    expect(requests.map((request) => request.headers.get('Authorization'))).toEqual([
      'Bearer token-of-user-1',
      'Bearer token-of-user-2',
      'Bearer token-of-user-3',
    ]);
  });

  it('gives up after 30 seconds by default', async () => {
    vi.useFakeTimers();
    const { api, respondWith } = overHttp();
    respondWith(neverAnswers);

    const call = api.sites.listSites().catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(29999);
    const pending = await Promise.race([call, Promise.resolve('pending')]);
    await vi.advanceTimersByTimeAsync(1);

    expect(pending).toBe('pending');
    expect(await call).toMatchObject({ name: 'TimeoutError' });
  });

  it('uses the time limit of the transport, and the one of a call before it', async () => {
    vi.useFakeTimers();
    const { api, respondWith } = overHttp({ timeout: 1000 });
    respondWith(neverAnswers);

    const short = api.sites.listSites({ timeoutMs: 100 }).catch((error: unknown) => error);
    const normal = api.sites.listSites().catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(100);
    const afterShort = await Promise.race([normal, Promise.resolve('pending')]);
    await vi.advanceTimersByTimeAsync(900);

    expect(await short).toMatchObject({ name: 'TimeoutError' });
    expect(afterShort).toBe('pending');
    expect(await normal).toMatchObject({ name: 'TimeoutError' });
  });

  it('stops when the app aborts the call', async () => {
    const { api, respondWith } = overHttp();
    respondWith(neverAnswers);
    const controller = new AbortController();

    const call = api.sites.listSites({ signal: controller.signal });
    controller.abort(new Error('the user left the page'));

    await expect(call).rejects.toThrow('the user left the page');
  });
});
