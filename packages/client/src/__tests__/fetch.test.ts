import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { CoreError, ErrorCode, type PeerInfo } from '@sitecore-marketplace-sdk/core';
import type { ClientSDK } from '../client';
import { testClient } from './test-client';

const encode = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).buffer as ArrayBuffer;

/** What the host answers to `host.request`: the API's response, with the body as bytes. */
const hostAnswer = (status: number, body?: unknown, statusText = '') => ({
  status,
  statusText,
  headers: { 'content-type': 'application/json', 'x-request-id': 'req-1' },
  body: body === undefined ? new ArrayBuffer(0) : encode(body),
});

afterEach(() => vi.restoreAllMocks());

describe('client.fetch()', () => {
  it('sends the request to the host as host.request: path, method, headers and body, never the origin', async () => {
    const { client, request } = testClient();
    request.mockResolvedValue(hostAnswer(200, []));

    await client.fetch(
      new Request('https://example.com/v1/sites/site-1?sitecoreContextId=ctx-1#top', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json', 'x-correlation-id': 'c-1' },
        body: JSON.stringify({ name: 'New name' }),
      }),
    );

    expect(request).toHaveBeenCalledTimes(1);
    const [action, payload, ...rest] = request.mock.calls[0];
    expect(action).toBe('host.request');
    expect(rest).toEqual([]);
    expect(payload).toEqual({
      path: '/v1/sites/site-1?sitecoreContextId=ctx-1#top',
      method: 'PATCH',
      headers: { 'content-type': 'application/json', 'x-correlation-id': 'c-1' },
      body: expect.any(ArrayBuffer),
      requiresAuth: true,
    });
    expect(JSON.stringify(payload)).not.toContain('example.com');
    expect(new TextDecoder().decode((payload as { body: ArrayBuffer }).body)).toBe('{"name":"New name"}');
  });

  it('sends a request without a body as one without a body', async () => {
    const { client, request } = testClient();
    request.mockResolvedValue(hostAnswer(200, []));

    await client.fetch(new Request('https://example.com/v1/sites'));

    expect(request.mock.calls[0][1]).toMatchObject({ path: '/v1/sites', method: 'GET', body: undefined });
  });

  it('resolves with the response of the API', async () => {
    const { client, request } = testClient();
    request.mockResolvedValue(hostAnswer(200, [{ id: 'site-1' }], 'OK'));

    const response = await client.fetch(new Request('https://example.com/v1/sites'));

    expect(response).toBeInstanceOf(Response);
    expect(response.ok).toBe(true);
    expect(response.status).toBe(200);
    expect(response.statusText).toBe('OK');
    expect(response.headers.get('x-request-id')).toBe('req-1');
    await expect(response.json()).resolves.toEqual([{ id: 'site-1' }]);
  });

  it.each([400, 401, 403, 404, 429, 500, 503])(
    'resolves with the response for HTTP %i too: it is an answer, not a failure of the request',
    async (status) => {
      const { client, request } = testClient();
      request.mockResolvedValue(hostAnswer(status, { title: 'Problem' }));

      const response = await client.fetch(new Request('https://example.com/v1/sites'));

      expect(response.ok).toBe(false);
      expect(response.status).toBe(status);
      await expect(response.json()).resolves.toEqual({ title: 'Problem' });
    },
  );

  it.each([204, 205, 304])('resolves with a response without a body for HTTP %i', async (status) => {
    const { client, request } = testClient();
    request.mockResolvedValue(hostAnswer(status));

    const response = await client.fetch(new Request('https://example.com/v1/sites/site-1', { method: 'DELETE' }));

    expect(response.status).toBe(status);
    await expect(response.text()).resolves.toBe('');
  });

  it('passes the timeout of the call to the bridge, not to the API', async () => {
    const { client, request } = testClient();
    request.mockResolvedValue(hostAnswer(200, []));

    await client.fetch(new Request('https://example.com/v1/sites'), { timeoutMs: 1500 });

    expect(request).toHaveBeenCalledExactlyOnceWith('host.request', expect.any(Object), { timeoutMs: 1500 });
    expect(request.mock.calls[0][1]).not.toHaveProperty('timeoutMs');
  });

  it('rejects with the CoreError of a request the host could not send', async () => {
    const { client, request } = testClient();
    const timeout = CoreError.timeout({ action: 'host.request', timeoutMs: 30000 });
    request.mockRejectedValue(timeout);
    const resolved = vi.fn();

    await expect(client.fetch(new Request('https://example.com/v1/sites')).then(resolved)).rejects.toBe(timeout);
    expect(resolved).not.toHaveBeenCalled();
  });

  it('fails with NOT_SUPPORTED, without a round trip, in a host that lists no host.request', async () => {
    const peer: PeerInfo = { protocol: 2, sdk: { name: 'host-sdk', version: '2.8.0' }, capabilities: ['application.context'] };
    const { client, request } = testClient({ peer });

    const failure = await client.fetch(new Request('https://example.com/v1/sites')).catch((error) => error);

    expect(failure).toBeInstanceOf(CoreError);
    expect(failure).toMatchObject({ code: ErrorCode.NOT_SUPPORTED, action: 'host.request' });
    expect(request).not.toHaveBeenCalled();
  });

  it('sends the request to a host on the bridge release that lists host.request, and passes its errors on as they are', async () => {
    const peer: PeerInfo = { protocol: 2, sdk: { name: 'host-sdk', version: '2.8.0' }, capabilities: ['host.request'] };
    const { client, request } = testClient({ peer });
    request.mockResolvedValueOnce(hostAnswer(200, [{ id: 'site-1' }]));

    const response = await client.fetch(new Request('https://example.com/v1/sites'));
    await expect(response.json()).resolves.toEqual([{ id: 'site-1' }]);

    // Only protocol-1 answers are read for "not supported"; this host says so itself.
    const failure = new CoreError(ErrorCode.EXECUTION_ERROR, 'Authentication required but getAccessToken method not provided.');
    request.mockRejectedValueOnce(failure);
    await expect(client.fetch(new Request('https://example.com/v1/sites'))).rejects.toBe(failure);
  });

  it('reads a protocol-1 host that has no getAccessToken as NOT_SUPPORTED', async () => {
    const { client, request } = testClient({ peer: { protocol: 1, capabilities: [] } });
    // The text host-sdk 2.6 and 2.7 throw.
    request.mockRejectedValue(
      new CoreError(ErrorCode.EXECUTION_ERROR, 'Authentication required but getAccessToken method not provided.'),
    );

    await expect(client.fetch(new Request('https://example.com/v1/sites'))).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action: 'host.request',
    });
  });

  it('is what a transport needs, as a type: a request in, a response out', () => {
    type Transport = { fetch(request: Request, options?: { timeoutMs?: number }): Promise<Response> };
    expectTypeOf<ClientSDK>().toMatchTypeOf<Transport>();
    expectTypeOf<ClientSDK['fetch']>().parameters.toEqualTypeOf<[request: Request, options?: { timeoutMs?: number }]>();
    expectTypeOf<ClientSDK['fetch']>().returns.toEqualTypeOf<Promise<Response>>();
  });
});
