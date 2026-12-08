import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CoreError, CoreSDK, ErrorCode, type PeerInfo } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import pkg from '../../package.json';

vi.mock('../logger');

const NAVBAR = { appLogo: 'logo.svg', appName: 'App', menu: [], helpLinks: [] };

/** A client whose host answered the handshake with `peer`. */
function clientWith(peer: PeerInfo | null) {
  const client = new ClientSDK({ target: window.parent, targetOrigin: 'https://host.app', selfOrigin: '' });
  vi.spyOn(client['coreSdk'], 'getPeer').mockReturnValue(peer);
  const request = vi.spyOn(client['coreSdk'], 'request').mockResolvedValue(undefined);
  return { client, request };
}

const PROTOCOL_2: PeerInfo = {
  protocol: 2,
  sdk: { name: 'host-sdk', version: '2.8.0' },
  capabilities: ['application.context', 'pages.context', 'pages.getValue', 'host.request'],
};
const PROTOCOL_1: PeerInfo = { protocol: 1, capabilities: [] };

afterEach(() => vi.restoreAllMocks());

describe('the handshake', () => {
  it('sends the client’s protocol, name and version', async () => {
    const initialize = vi.spyOn(CoreSDK.prototype, 'initialize').mockImplementation(() => {});
    vi.spyOn(CoreSDK.prototype, 'connect').mockResolvedValue();
    await new ClientSDK({ target: window.parent, targetOrigin: 'https://host.app', selfOrigin: '' }).initialize();

    expect(initialize).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'client',
        version: '1',
        protocol: 2,
        sdk: { name: 'client', version: pkg.version },
      }),
    );
  });
});

describe('client.host and client.supports()', () => {
  it('reports a host that sent nothing as protocol 1 without capabilities', () => {
    for (const peer of [null, PROTOCOL_1]) {
      const { client } = clientWith(peer);
      expect(client.host).toEqual({ protocol: 1, version: undefined, capabilities: [] });
      expect(client.supports('application.context')).toBe(false);
    }
  });

  it('reports what a protocol-2 host sent', () => {
    const { client } = clientWith(PROTOCOL_2);
    expect(client.host).toEqual({
      protocol: 2,
      version: '2.8.0',
      capabilities: PROTOCOL_2.capabilities,
    });
    expect(client.supports('pages.context')).toBe(true);
    expect(client.supports('pages.getValue')).toBe(true);
    // Capabilities are matched by their exact name.
    expect(client.supports('pages.context:mutation')).toBe(false);
    expect(client.supports('pages.context:query')).toBe(false);
    expect(client.supports('application.urlState')).toBe(false);
  });

  it('hands out a copy of the capabilities', () => {
    const { client } = clientWith(PROTOCOL_2);
    client.host.capabilities.push('pages.closeApp');
    expect(client.supports('pages.closeApp')).toBe(false);
  });
});

describe('requests to a protocol-2 host', () => {
  let client: ClientSDK;
  let request: ReturnType<typeof clientWith>['request'];

  beforeEach(() => {
    ({ client, request } = clientWith(PROTOCOL_2));
  });

  it.each([
    ['a direct method', () => client.closeApp(), 'pages.closeApp'],
    ['a mutation', () => client.mutate('pages.reloadCanvas'), 'pages.reloadCanvas'],
    [
      'URL state',
      () => client.mutate('application.urlState', { params: { state: null } }),
      'application.urlState',
    ],
    ['logout', () => client.logout(), 'host.logout'],
  ])('fail with NOT_SUPPORTED for %s the host does not list, without asking it', async (_, call, action) => {
    const error = await call().catch((e: unknown) => e);

    expect(error).toBeInstanceOf(CoreError);
    expect(error).toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action,
      suggestion: expect.stringContaining('client.supports()'),
    });
    expect(request).not.toHaveBeenCalled();
  });

  it('reports an unlisted query as a NOT_SUPPORTED result', async () => {
    const result = await client.query('site.context');

    expect(result.error).toMatchObject({ code: ErrorCode.NOT_SUPPORTED, action: 'site.context' });
    expect(request).not.toHaveBeenCalled();
  });

  it('go to the host for a listed action, sent with or without a suffix', async () => {
    await client.query('pages.context');
    await client.getValue();
    // The host lists the query of this key only; it is the host that refuses the mutation.
    await client.mutate('pages.context', { params: { itemId: 'page-2' } });

    expect(request.mock.calls.map(([action]) => action)).toEqual([
      'pages.context:query',
      'pages.getValue',
      'pages.context:mutation',
    ]);
  });

  it('keep the host’s errors as they are', async () => {
    const notFound = new CoreError(ErrorCode.METHOD_NOT_FOUND, 'No handler found');
    const failed = new CoreError(ErrorCode.EXECUTION_ERROR, 'getValue method is not implemented.');
    request.mockRejectedValueOnce(notFound).mockRejectedValueOnce(failed);

    await expect(client.getValue()).rejects.toBe(notFound);
    await expect(client.getValue()).rejects.toBe(failed);
  });

  it('do not include top-bar items when the host lists no top bar', async () => {
    await client['setNavbarItems'](NAVBAR);
    expect(request).not.toHaveBeenCalled();

    const withTopBar = clientWith({
      ...PROTOCOL_2,
      capabilities: [...PROTOCOL_2.capabilities, 'host.setNavbarItems'],
    });
    await withTopBar.client['setNavbarItems'](NAVBAR);
    expect(withTopBar.request).toHaveBeenCalledWith('host.setNavbarItems', NAVBAR);
  });
});

describe('requests to a protocol-2 host that sent no list', () => {
  it.each([
    ['no capabilities', { protocol: 2, sdk: { name: 'host-sdk', version: '3.0.0' }, capabilities: [] }],
    ['no capabilities and no version', { protocol: 2, capabilities: [] }],
  ])('go to the host when it sent %s: nothing was said, so nothing is refused here', async (_, peer) => {
    const { client, request } = clientWith(peer);

    await client.query('application.context');
    await client.closeApp();
    await client['setNavbarItems'](NAVBAR);

    expect(client.supports('application.context')).toBe(false);
    expect(request.mock.calls.map(([action]) => action)).toEqual([
      'application.context:query',
      'pages.closeApp',
      'host.setNavbarItems',
    ]);
  });

  it('keep the errors of such a host as they are', async () => {
    const { client, request } = clientWith({ protocol: 2, capabilities: [] });
    const notFound = new CoreError(ErrorCode.METHOD_NOT_FOUND, 'No handler found');
    request.mockRejectedValue(notFound);

    await expect(client.closeApp()).rejects.toBe(notFound);
  });
});

describe('requests to a protocol-1 host', () => {
  let client: ClientSDK;
  let request: ReturnType<typeof clientWith>['request'];

  beforeEach(() => {
    ({ client, request } = clientWith(PROTOCOL_1));
  });

  it('always go to the host, which lists nothing', async () => {
    await client.closeApp();
    await client['setNavbarItems'](NAVBAR);

    expect(request.mock.calls.map(([action]) => action)).toEqual(['pages.closeApp', 'host.setNavbarItems']);
  });

  it.each([
    ['METHOD_NOT_FOUND', new CoreError(ErrorCode.METHOD_NOT_FOUND, 'No handler found for request action "pages.closeApp".')],
    [
      '"method is not implemented"',
      new CoreError(ErrorCode.EXECUTION_ERROR, '[client SDK] closeApp method is not implemented.'),
    ],
  ])('turn %s into NOT_SUPPORTED', async (_, hostError) => {
    request.mockRejectedValue(hostError);

    const error = await client.closeApp().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(CoreError);
    expect(error).toMatchObject({ code: ErrorCode.NOT_SUPPORTED, action: 'pages.closeApp' });
  });

  it.each([
    ['another execution error', new CoreError(ErrorCode.EXECUTION_ERROR, 'The page is locked')],
    [
      'the "No schema" error for an action other than URL state',
      new CoreError(ErrorCode.EXECUTION_ERROR, 'No schema available for key: pages.closeApp'),
    ],
    ['a timeout', new CoreError(ErrorCode.TIMEOUT, 'Request timed out')],
    ['an error that is not a CoreError', new Error('method is not implemented.')],
  ])('keep %s as it is', async (_, hostError) => {
    request.mockRejectedValue(hostError);

    await expect(client.closeApp()).rejects.toBe(hostError);
  });
});
