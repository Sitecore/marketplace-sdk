import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CoreError, CoreSDK, ErrorCode } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import { resetInit, testClient } from './test-client';

const config = { origin: 'https://host.app', target: window.parent };

function quietConsole() {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
}

beforeEach(quietConsole);
afterEach(() => {
  resetInit();
  vi.restoreAllMocks();
});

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

});

describe('keys of the 0.x API modules', () => {
  it.each([
    ['query', 'xmc.sites.listSites'],
    ['mutate', 'ai.skills.generateBrandReview'],
  ] as const)('fail at once on %s with NOT_SUPPORTED, naming what replaces them', async (method, key) => {
    const { client, request } = testClient();

    await expect(client[method](key as never)).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action: key,
      suggestion: expect.stringContaining('createAPIClient(client)'),
    });
    expect(request).not.toHaveBeenCalled();
  });
});

describe('client.query()', () => {
  it('asks the host and resolves with its answer', async () => {
    const { client, request } = testClient();
    const state = { organizationId: 'org-1' };
    request.mockResolvedValue(state);

    await expect(client.query('host.state')).resolves.toBe(state);
    expect(request).toHaveBeenCalledExactlyOnceWith('host.state:query', undefined);
  });

  it('passes the timeout of the call to the bridge', async () => {
    const { client, request } = testClient();
    await client.query('application.context', { timeoutMs: 250 });

    expect(request).toHaveBeenCalledExactlyOnceWith('application.context:query', undefined, {
      timeoutMs: 250,
    });
  });

  it('rejects with the error of a failed request, and never resolves with it', async () => {
    const { client, request } = testClient();
    const failure = new CoreError(ErrorCode.EXECUTION_ERROR, 'The page could not be loaded');
    request.mockRejectedValue(failure);
    const resolved = vi.fn();

    await expect(client.query('pages.context').then(resolved)).rejects.toBe(failure);
    expect(resolved).not.toHaveBeenCalled();
  });
});

describe('client.mutate()', () => {
  it('sends the mutation and resolves with the answer', async () => {
    const { client, request } = testClient();
    request.mockResolvedValueOnce(undefined).mockResolvedValueOnce({ ok: true });

    await expect(client.mutate('pages.reloadCanvas')).resolves.toBeUndefined();
    await expect(
      client.mutate('pages.context', { params: { itemId: 'page-2', language: 'en' } }),
    ).resolves.toEqual({ ok: true });

    expect(request.mock.calls).toEqual([
      ['pages.reloadCanvas:mutation', undefined],
      ['pages.context:mutation', { itemId: 'page-2', language: 'en' }],
    ]);
  });

  it('rejects with the error of a failed request', async () => {
    const { client, request } = testClient();
    const failure = new CoreError(ErrorCode.NOT_SUPPORTED);
    request.mockRejectedValue(failure);

    await expect(client.mutate('pages.reloadCanvas')).rejects.toBe(failure);
  });

  it('does not take the 0.x callbacks: they are never called', async () => {
    const { client, request } = testClient();
    const onSuccess = vi.fn();
    const onError = vi.fn();
    const options = { onSuccess, onError } as object;

    await client.mutate('pages.reloadCanvas', options);
    request.mockRejectedValue(new CoreError(ErrorCode.TIMEOUT));
    await expect(client.mutate('pages.reloadCanvas', options)).rejects.toThrow();

    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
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

    const failure = await client.navigateToExternalUrl('').catch((error) => error);
    expect(failure).toBeInstanceOf(CoreError);
    expect(failure).toMatchObject({
      code: ErrorCode.INVALID_REQUEST,
      message: 'URL is required for navigateToExternalUrl',
    });
    expect(request).not.toHaveBeenCalled();
  });

  it('setRoute() tells the host the route of the app, and returns at once', () => {
    const { client, send } = testClient();

    expect(client.setRoute('/products/123?tab=seo#top')).toBeUndefined();

    expect(send).toHaveBeenCalledExactlyOnceWith('client.route', { route: '/products/123?tab=seo#top' });
  });

  it('setRoute() needs a path', () => {
    const { client, send } = testClient();
    let failure: unknown;
    try {
      client.setRoute('');
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(CoreError);
    expect(failure).toMatchObject({ code: ErrorCode.INVALID_REQUEST, message: 'A path is required for setRoute' });
    expect(send).not.toHaveBeenCalled();
  });

  it('setRoute() fails with NOT_CONNECTED before the client is connected, and after destroy()', () => {
    const notConnected = ClientSDK.create({ target: window.parent, origin: 'https://host.app' });
    expect(() => notConnected.setRoute('/a')).toThrow(expect.objectContaining({ code: ErrorCode.NOT_CONNECTED }));
    notConnected.destroy();
    expect(() => notConnected.setRoute('/a')).toThrow(
      expect.objectContaining({ code: ErrorCode.NOT_CONNECTED, message: expect.stringContaining('destroyed') }),
    );
  });

  it('has no emitRouteEvent(): it is setRoute() now', () => {
    const { client } = testClient();
    expect('emitRouteEvent' in client).toBe(false);
  });
});
