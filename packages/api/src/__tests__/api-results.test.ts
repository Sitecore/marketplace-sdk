import { afterEach, describe, expect, it, vi } from 'vitest';
import { CoreError, ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/core';

import { APIError, isAPIError } from '../index';
import { overHttp, throughHost, type Setup } from './transports';

afterEach(() => {
  vi.unstubAllGlobals();
});

const problem = {
  type: 'https://tools.ietf.org/html/rfc7231#section-6.5.4',
  title: 'Not Found',
  status: 404,
  detail: 'Site skate-park was not found.',
  traceId: '00-982607166a542147b435be3a847ddd71-fc75498eb9f09d48-00',
};

const failure = (call: Promise<unknown>): Promise<unknown> =>
  call.then(
    (value) => {
      throw new Error(`The call resolved with ${JSON.stringify(value)}`);
    },
    (error: unknown) => error,
  );

// Results and errors are the same on both transports: every test in this block runs against both.
describe.each<[string, () => Setup]>([
  ['through the host', throughHost],
  ['over HTTP', overHttp],
])('a call %s', (_name, setup) => {
  it('resolves with the body of the response, not with an envelope around it', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json([{ id: 'site-1', name: 'skate-park' }]));

    const sites = await api.sites.listSites();

    expect(sites).toEqual([{ id: 'site-1', name: 'skate-park' }]);
  });

  it('resolves with the data and the response when the call sets raw', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json([{ id: 'site-1' }], { headers: { etag: '"v7"' } }));

    const result = await api.sites.listSites({ raw: true });

    expect(result.data).toEqual([{ id: 'site-1' }]);
    expect(result.response).toBeInstanceOf(Response);
    expect(result.response.headers.get('etag')).toBe('"v7"');
    expect(Object.keys(result).sort()).toEqual(['data', 'response']);
  });

  it('does not send raw to the API', async () => {
    const { api, sent } = setup();

    await api.sites.listSites({ raw: true, query: { sitecoreContextId: 'ctx-1' } });

    expect(new URL(sent().url).search).toBe('?sitecoreContextId=ctx-1');
  });

  it('resolves when the API answers with no content', async () => {
    const { api, respondWith } = setup();
    respondWith(() => new Response(null, { status: 204 }));

    await expect(api.sites.deleteSite({ path: { siteId: 'site-1' } })).resolves.not.toThrow();
  });

  it('resolves with the body as a stream when the call asks for one', async () => {
    const { api, respondWith } = setup();
    respondWith(
      () => new Response('one two three', { headers: { 'Content-Type': 'text/event-stream' } }),
    );

    const stream = await api.sites.listSites({ parseAs: 'stream' });

    expect(stream).toBeInstanceOf(ReadableStream);
    expect(await new Response(stream as unknown as ReadableStream).text()).toBe('one two three');
  });

  it('rejects with an APIError when the API answers with an error status', async () => {
    const { api, respondWith } = setup();
    respondWith(() =>
      Response.json(problem, {
        status: 404,
        statusText: 'Not Found',
        headers: { 'x-request-id': 'req-42' },
      }),
    );

    const error = await failure(api.sites.retrieveSite({ path: { siteId: 'skate-park' } }));

    expect(error).toBeInstanceOf(APIError);
    expect(error).toBeInstanceOf(CoreError);
    expect(error).toBeInstanceOf(Error);
    expect(error).toMatchObject({
      name: 'APIError',
      code: ErrorCode.API_ERROR,
      status: 404,
      operation: 'sites.retrieveSite',
      action: 'sites.retrieveSite',
      body: problem,
      requestId: 'req-42',
      retryable: false,
      message: 'sites.retrieveSite failed with 404 Not Found: Site skate-park was not found.',
    });
    expect((error as APIError).suggestion).toContain('sitecoreContextId');
    expect((error as APIError).response.status).toBe(404);
  });

  // Not one of these may come back as a value, as HTTP errors did in 0.x.
  it.each([400, 401, 403, 404, 409, 422, 429, 500, 502, 503, 504])(
    'rejects on status %i',
    async (status) => {
      const { api, respondWith } = setup();
      respondWith(() => Response.json({ title: 'Failed' }, { status }));

      const error = await failure(api.sites.listSites());
      const viaRaw = await failure(api.sites.listSites({ raw: true }));

      expect(isAPIError(error)).toBe(true);
      expect(isAPIError(viaRaw)).toBe(true);
      expect((error as APIError).status).toBe(status);
      expect((error as APIError).retryable).toBe([429, 502, 503, 504].includes(status));
      expect((error as APIError).suggestion?.length).toBeGreaterThan(20);
    },
  );

  it('keeps an error body that is not JSON as text', async () => {
    const { api, respondWith } = setup();
    respondWith(
      () => new Response('Bad gateway', { status: 502, headers: { 'Content-Type': 'text/plain' } }),
    );

    const error = (await failure(api.sites.listSites())) as APIError;

    expect(error.body).toBe('Bad gateway');
    expect(error.message).toBe('sites.listSites failed with 502: Bad gateway');
  });

  it('takes the request ID from the body when no header has one', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json(problem, { status: 404 }));

    const error = (await failure(api.sites.listSites())) as APIError;

    expect(error.requestId).toBe(problem.traceId);
  });

  it('has no request ID when the API sent none', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json({ title: 'Failed' }, { status: 500 }));

    const error = (await failure(api.sites.listSites())) as APIError;

    expect(error).not.toHaveProperty('requestId');
    expect(error.message).toBe('sites.listSites failed with 500: Failed');
  });

  it('keeps the response out of what a log or a clone of the error shows', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json(problem, { status: 404 }));

    const error = (await failure(api.sites.listSites())) as APIError;

    expect(Object.keys(error)).not.toContain('response');
    expect(JSON.parse(JSON.stringify(error))).toMatchObject({
      status: 404,
      operation: 'sites.listSites',
    });
  });
});

describe('isAPIError', () => {
  const response = () => Response.json(problem, { status: 404 });

  it('recognises an APIError, and is not fooled by other errors', () => {
    expect(isAPIError(new APIError('sites.listSites', response(), problem))).toBe(true);
    expect(isAPIError(CoreError.timeout({ action: 'host.request' }))).toBe(false);
    expect(isAPIError(new Error('404'))).toBe(false);
    expect(isAPIError({ status: 404, operation: 'sites.listSites' })).toBe(false);
    expect(isAPIError(undefined)).toBe(false);
    expect(isAPIError(null)).toBe(false);
  });

  it('is a CoreError to code that handles SDK errors', () => {
    const error = new APIError('sites.listSites', response(), problem);

    expect(isCoreError(error)).toBe(true);
    expect(error.docsUrl).toContain('#API_ERROR');
  });

  // An app can end up with two copies of the package, for example one bundled into a library.
  it('recognises an APIError of another copy of the package, where instanceof fails', async () => {
    vi.resetModules();
    const otherCopy = await import('../errors');
    const error = new otherCopy.APIError('sites.listSites', response(), problem);

    expect(otherCopy.APIError).not.toBe(APIError);
    expect(error instanceof APIError).toBe(false);
    expect(isAPIError(error)).toBe(true);
  });
});

describe('a call that gets no answer in time', () => {
  it('through the host, rejects with TIMEOUT and the name of the operation', async () => {
    const { api, fetch } = throughHost();
    // What the client SDK rejects with when the host does not answer `host.request`.
    fetch.mockRejectedValue(CoreError.timeout({ action: 'host.request', timeoutMs: 30000 }));

    const error = await failure(api.sites.listSites());

    expect(isCoreError(error)).toBe(true);
    expect(isAPIError(error)).toBe(false);
    expect(error).toMatchObject({
      code: ErrorCode.TIMEOUT,
      message: 'Request "sites.listSites" timed out after 30000 ms',
      action: 'sites.listSites',
      details: { action: 'sites.listSites', timeoutMs: 30000 },
    });
    expect((error as CoreError).suggestion).toContain('timeoutMs');
  });

  it('through the host, passes on every other error of the client SDK as it is', async () => {
    const { api, fetch } = throughHost();
    const notSupported = CoreError.notSupported('host.request');
    fetch.mockRejectedValue(notSupported);

    expect(await failure(api.sites.listSites())).toBe(notSupported);
  });
});
