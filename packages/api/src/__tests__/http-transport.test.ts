// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/core';

import { isAPIError } from '../index';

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

    expect(sent().url).toBe(
      'https://edge-platform.sitecorecloud.io/authoring/api/v1/sites?sitecoreContextId=ctx-1',
    );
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
    const error = await call;
    expect(isCoreError(error)).toBe(true);
    expect(isAPIError(error)).toBe(false);
    expect(error).toMatchObject({
      code: ErrorCode.TIMEOUT,
      message: 'Request "sites.listSites" timed out after 30000 ms',
      action: 'sites.listSites',
      details: { action: 'sites.listSites', timeoutMs: 30000 },
    });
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

    expect(await short).toMatchObject({ code: ErrorCode.TIMEOUT, details: { timeoutMs: 100 } });
    expect(afterShort).toBe('pending');
    expect(await normal).toMatchObject({ code: ErrorCode.TIMEOUT, details: { timeoutMs: 1000 } });
  });

  it('counts the time the body takes to arrive, unless the call streams it', async () => {
    vi.useFakeTimers();
    const { api, respondWith } = overHttp({ timeout: 1000 });
    // The headers arrive at once; the body never ends.
    const slowBody = (request: Request) =>
      new Response(
        new ReadableStream({
          start(controller) {
            request.signal.addEventListener(
              'abort',
              () => controller.error(request.signal.reason),
              { once: true },
            );
          },
        }),
        { headers: { 'Content-Type': 'application/json' } },
      );
    respondWith(slowBody);

    const buffered = api.sites.listSites().catch((error: unknown) => error);
    const streamed = api.sites.listSites({ parseAs: 'stream' });
    await vi.advanceTimersByTimeAsync(1000);

    expect(await buffered).toMatchObject({ code: ErrorCode.TIMEOUT });
    expect(await streamed).toBeInstanceOf(ReadableStream);
  });

  it('lets the app stop a streamed body after the headers arrived', async () => {
    const { api, respondWith } = overHttp();
    respondWith(
      (request) =>
        new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode('data: one\n\n'));
              request.signal.addEventListener(
                'abort',
                () => controller.error(request.signal.reason),
                {
                  once: true,
                },
              );
            },
          }),
          { headers: { 'Content-Type': 'text/event-stream' } },
        ),
    );
    const controller = new AbortController();

    const stream = (await api.sites.listSites({
      parseAs: 'stream',
      signal: controller.signal,
    })) as unknown as ReadableStream<Uint8Array>;
    const reader = stream.getReader();
    await reader.read();
    controller.abort(new Error('the user left the page'));
    const next = reader.read().then(
      () => 'still open',
      (error: Error) => error.message,
    );

    expect(
      await Promise.race([next, new Promise((resolve) => setTimeout(resolve, 500, 'still open'))]),
    ).toBe('the user left the page');
  });

  it('stops when the app aborts the call', async () => {
    const { api, respondWith } = overHttp();
    respondWith(neverAnswers);
    const controller = new AbortController();

    const call = api.sites.listSites({ signal: controller.signal });
    controller.abort(new Error('the user left the page'));

    await expect(call).rejects.toThrow('the user left the page');
  });

  it('rejects with TOKEN_ERROR, and sends nothing, when the app cannot provide a token', async () => {
    const cause = new Error('refresh token expired');
    const { api, fetch } = overHttp({ getAccessToken: () => Promise.reject(cause) });

    const error = await api.sites.listSites().catch((reason: unknown) => reason);

    expect(error).toMatchObject({
      code: ErrorCode.TOKEN_ERROR,
      message: 'Failed to get an access token: refresh token expired',
      details: cause,
    });
    expect(fetch).not.toHaveBeenCalled();
  });

  it('rejects with EXECUTION_ERROR and the operation when the request cannot be sent', async () => {
    const cause = new TypeError('fetch failed');
    const { api, respondWith } = overHttp();
    respondWith(() => Promise.reject(cause));

    const error = await api.sites.listSites().catch((reason: unknown) => reason);

    expect(isCoreError(error)).toBe(true);
    expect(error).toMatchObject({
      code: ErrorCode.EXECUTION_ERROR,
      message: 'sites.listSites could not be sent: fetch failed',
      action: 'sites.listSites',
      details: cause,
    });
  });
});
