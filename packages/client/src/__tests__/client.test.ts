import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CoreSDK } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import { testClient } from './test-client';

const config = { origin: 'https://host.app', target: window.parent };

function quietConsole() {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
}

beforeEach(quietConsole);
afterEach(() => vi.restoreAllMocks());

describe('ClientSDK.init()', () => {
  /** A host that answers the handshake, and every request with nothing. */
  function host() {
    return {
      initialize: vi.spyOn(CoreSDK.prototype, 'initialize').mockImplementation(() => {}),
      connect: vi.spyOn(CoreSDK.prototype, 'connect').mockResolvedValue(),
      request: vi.spyOn(CoreSDK.prototype, 'request').mockResolvedValue(undefined),
      destroy: vi.spyOn(CoreSDK.prototype, 'destroy'),
    };
  }

  it('connects and resolves with the client', async () => {
    const { initialize, connect } = host();
    const client = await ClientSDK.init(config);

    expect(client).toBeInstanceOf(ClientSDK);
    expect(initialize).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'client', targetOrigin: 'https://host.app' }),
    );
    expect(connect).toHaveBeenCalledTimes(1);
  });

  it('rejects when the handshake fails, and stops listening', async () => {
    const { connect, destroy } = host();
    const failure = new Error('failed initialization');
    connect.mockRejectedValue(failure);

    await expect(ClientSDK.init(config)).rejects.toThrow('failed initialization');
    expect(console.error).toHaveBeenCalledWith('Client handshake failed:', failure);
    expect(destroy).toHaveBeenCalledTimes(1);
  });

  it('sends the top-bar items after the handshake', async () => {
    const { request } = host();
    const navbarItems = { appLogo: 'logo.svg', appName: 'App', menu: [], helpLinks: [] };
    await ClientSDK.init({ ...config, navbarItems });

    expect(request).toHaveBeenCalledExactlyOnceWith('host.setNavbarItems', navbarItems);
  });

  it('registers the modules it is given', async () => {
    host();
    const module = { namespace: 'testModule', invokeOperation: vi.fn().mockResolvedValue('answer') };
    const client = await ClientSDK.init({ ...config, modules: [module] });

    await client.query('testModule.operation' as never, { params: { query: { id: '1' } } } as never);
    expect(module.invokeOperation).toHaveBeenCalledWith(
      'operation',
      expect.objectContaining({ query: { id: '1' }, fetch: expect.any(Function) }),
    );
  });
});

describe('modules', () => {
  it('send their HTTP requests through the host, with the timeout of the call', async () => {
    const { client, request } = testClient();
    request.mockResolvedValue({ status: 200 });
    client['registerModule']({
      namespace: 'timeoutTest',
      invokeOperation: async (_operation, options) =>
        options.fetch(new Request('https://example.com/test?x=1', { headers: { 'x-app': 'yes' } })),
    });

    await client.query('timeoutTest.get' as never, { params: { query: {} }, timeoutMs: 100 } as never);

    // The timeout goes to the bridge, not into the HTTP request.
    expect(request).toHaveBeenLastCalledWith(
      'host.request',
      expect.objectContaining({ path: '/test?x=1', method: 'GET', requiresAuth: true }),
      { timeoutMs: 100 },
    );
    expect(request.mock.lastCall![1]).not.toHaveProperty('timeoutMs');
    expect((request.mock.lastCall![1] as { headers: Record<string, string> }).headers).toMatchObject({
      'x-app': 'yes',
    });
  });

  it('are found by the part of the key before the first dot', async () => {
    const { client, request } = testClient();
    const invokeOperation = vi.fn().mockResolvedValue('from the module');
    client['registerModule']({ namespace: 'testModule', invokeOperation });

    await client.mutate('testModule.sites.create' as never);
    await client.query('host.state');

    expect(invokeOperation).toHaveBeenCalledExactlyOnceWith('sites.create', expect.any(Object));
    // A key without a module goes to the host.
    expect(request).toHaveBeenCalledExactlyOnceWith('host.state:query', undefined);
  });
});

describe('client.query()', () => {
  it('asks the host and returns its answer', async () => {
    const { client, request } = testClient();
    const state = { organizationId: 'org-1' };
    request.mockResolvedValue(state);

    const result = await client.query('host.state');

    expect(request).toHaveBeenCalledExactlyOnceWith('host.state:query', undefined);
    expect(result).toMatchObject({
      data: state,
      error: undefined,
      status: 'success',
      isLoading: false,
      isError: false,
      isSuccess: true,
    });
  });

  it('passes the timeout of the call to the bridge', async () => {
    const { client, request } = testClient();
    await client.query('application.context', { timeoutMs: 250 });

    expect(request).toHaveBeenCalledExactlyOnceWith('application.context:query', undefined, {
      timeoutMs: 250,
    });
  });

  it('returns a failure as an error result', async () => {
    const { client, request } = testClient();
    const failure = new Error('Query failed');
    request.mockRejectedValue(failure);

    const result = await client.query('host.state');

    expect(result).toMatchObject({
      data: undefined,
      error: failure,
      status: 'error',
      isLoading: false,
      isError: true,
      isSuccess: false,
    });
    expect(console.error).toHaveBeenCalledWith('Query (host.state) error:', failure);
  });

  it('asks again on refetch()', async () => {
    const { client, request } = testClient();
    request.mockResolvedValueOnce({ organizationId: 'org-1' }).mockResolvedValueOnce({ organizationId: 'org-2' });

    const first = await client.query('host.state');
    const second = await first.refetch();

    expect(second.data).toEqual({ organizationId: 'org-2' });
    expect(request).toHaveBeenCalledTimes(2);
  });
});

describe('client.mutate()', () => {
  it('sends the mutation and resolves with the answer', async () => {
    const { client, request } = testClient();
    const onSuccess = vi.fn();
    const onError = vi.fn();

    await client.mutate('pages.reloadCanvas', { onSuccess, onError });
    await client.mutate('pages.context', { params: { itemId: 'page-2', language: 'en' } });

    expect(request.mock.calls).toEqual([
      ['pages.reloadCanvas:mutation', undefined],
      ['pages.context:mutation', { itemId: 'page-2', language: 'en' }],
    ]);
    expect(onSuccess).toHaveBeenCalledExactlyOnceWith(undefined);
    expect(onError).not.toHaveBeenCalled();
  });

  it('rejects when the host fails', async () => {
    const { client, request } = testClient();
    const failure = new Error('Mutation failed');
    request.mockRejectedValue(failure);
    const onSuccess = vi.fn();
    const onError = vi.fn();

    await expect(client.mutate('pages.reloadCanvas', { onSuccess, onError })).rejects.toThrow(failure);

    expect(console.error).toHaveBeenCalledWith('Mutation (pages.reloadCanvas) error:', failure);
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledExactlyOnceWith(failure);
  });
});

describe('the direct methods', () => {
  it.each([
    ['logout', [], 'host.logout', undefined],
    ['openProfile', [], 'host.openProfile', undefined],
    ['getValue', [], 'pages.getValue', {}],
    ['getPageHTML', [], 'pages.getPageHTML', {}],
    ['closeApp', [], 'pages.closeApp', {}],
    ['setValue', ['new value'], 'pages.setValue', { value: 'new value', canvasReload: undefined }],
    ['setValue', ['new value', true], 'pages.setValue', { value: 'new value', canvasReload: true }],
    ['navigateToExternalUrl', ['https://example.com'], 'host.navigateTo.externalUrl', { url: 'https://example.com', newTab: true }],
    ['navigateToExternalUrl', ['https://example.com', false], 'host.navigateTo.externalUrl', { url: 'https://example.com', newTab: false }],
  ] as const)('%s(%j) sends %s', async (method, args, action, payload) => {
    const { client, request } = testClient();
    await (client[method] as (...values: unknown[]) => Promise<unknown>)(...args);

    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0].slice(0, 2)).toEqual([action, payload]);
  });

  it('getValue() and getPageHTML() resolve with what the host answers', async () => {
    const { client, request } = testClient();
    request.mockResolvedValueOnce('the value').mockResolvedValueOnce('<html></html>');

    await expect(client.getValue()).resolves.toBe('the value');
    await expect(client.getPageHTML()).resolves.toBe('<html></html>');
  });

  it('navigateToExternalUrl() needs a URL', async () => {
    const { client, request } = testClient();

    await expect(client.navigateToExternalUrl('')).rejects.toThrow('URL is required for navigateToExternalUrl');
    expect(request).not.toHaveBeenCalled();
  });

  it('emitRouteEvent() tells the host the route of the app', async () => {
    const { client, send } = testClient();
    await client.emitRouteEvent('/products/123');

    expect(send).toHaveBeenCalledExactlyOnceWith('client.route', { route: '/products/123' });
    await expect(client.emitRouteEvent('')).rejects.toThrow('Route is required for sendRouteEvent');
  });
});
