import { webcrypto } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// The core that host-sdk 2.6.0 and 2.7.0 bundle, as deployed hosts run it.
import * as core050 from 'core-0.5.0';
import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import { resetInit } from './test-client';
import {
  HOST_ORIGIN,
  releasedHost,
  settle,
  type HostHandshake,
  type ReleasedCoreClass,
  type ReleasedHost,
} from '../../../core/src/__tests__/released-host';

/**
 * The client SDK 1.0 against the host side of released cores, which answer as the Host SDK that
 * bundles them answers. The error texts below are the Host SDK's own.
 */
interface ReleasedHostCore {
  label: string;
  CoreSDK: ReleasedCoreClass;
  CoreError: new (code: any, message: string, details?: unknown, options?: any) => Error;
  /** Whether this core can send the handshake v2 fields and the error context (0.6 and later). */
  handshakeV2: boolean;
}

const RELEASED_HOST_CORES: ReleasedHostCore[] = [
  {
    label: 'core 0.5.0 (host-sdk 2.6 and 2.7)',
    CoreSDK: core050.CoreSDK as unknown as ReleasedCoreClass,
    CoreError: core050.CoreError,
    handshakeV2: false,
  },
];

const APP_CONTEXT = { id: 'app-1', url: 'https://app.example.com', installationId: 'inst-1' };
const NAVBAR = { appLogo: 'logo.svg', appName: 'App', menu: [], helpLinks: [] };

/** What host-sdk 2.8 sends in its handshake, in a host with Pages methods and no top bar. */
const BRIDGE_HANDSHAKE: HostHandshake = {
  protocol: 2,
  sdk: { name: 'host-sdk', version: '2.8.0' },
  capabilities: ['application.context', 'pages.context', 'pages.getValue', 'host.request'],
};

/**
 * The Host SDK's answer to `host.request`: it calls the API and posts the response back with the
 * body as bytes. `seen` gets what the app's request looked like on the host's side.
 */
function apiThroughHost(host: ReleasedHost['host'], seen: Array<Record<string, unknown>>, status = 200) {
  host.onRequest('host.request', (payload) => {
    seen.push({ ...payload, body: payload.body ? new TextDecoder().decode(payload.body) : undefined });
    return {
      status,
      statusText: status === 200 ? 'OK' : 'Not Found',
      headers: { 'content-type': 'application/json' },
      body: new TextEncoder().encode(JSON.stringify(status === 200 ? [{ id: 'site-1' }] : { title: 'Not found' })).buffer,
    };
  });
}

function quietConsole() {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
}

// This package's test setup leaves `crypto` with `subtle` only. Released cores create their
// message IDs with `uuid`, which needs the rest.
beforeEach(() => vi.stubGlobal('crypto', webcrypto));
afterEach(() => vi.unstubAllGlobals());

describe.each(RELEASED_HOST_CORES)('client 1.0 in a protocol-1 host on $label', (released) => {
  let pair: ReleasedHost;

  beforeEach(() => {
    quietConsole();
    pair = releasedHost(released.CoreSDK);
    pair.start();
    pair.attach();
    pair.host.onRequest('application.context', () => APP_CONTEXT);
  });

  afterEach(() => {
    resetInit();
    pair.close();
    vi.restoreAllMocks();
  });

  const init = (config: Partial<Parameters<typeof ClientSDK.init>[0]> = {}) =>
    ClientSDK.init({ target: pair.target, origin: HOST_ORIGIN, ...config });

  it('connects and reports a host that says nothing about itself', async () => {
    const client = await init();

    expect(client.host).toEqual({ protocol: 1, version: undefined, capabilities: [] });
    expect(client.supports('application.context')).toBe(false);
    // The host answered an init that carries the client's protocol and version.
    expect(pair.toHost[0]).toMatchObject({
      type: 'handshake',
      protocol: 2,
      sdk: { name: 'client', version: expect.stringMatching(/^\d+\.\d+\.\d+/) },
    });
  });

  it('still asks the host, although it lists no capabilities', async () => {
    const client = await init();

    // The answer is the data itself.
    await expect(client.query('application.context')).resolves.toEqual(APP_CONTEXT);
  });

  it('turns "method is not implemented" into NOT_SUPPORTED', async () => {
    pair.host.onRequest('pages.context', () => {
      throw new Error('getPagesContext method is not implemented.');
    });
    pair.host.onRequest('pages.getValue', () => {
      throw new Error('getValue method is not implemented.');
    });
    const client = await init();

    await expect(client.query('pages.context')).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action: 'pages.context',
    });
    await expect(client.getValue()).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action: 'pages.getValue',
    });
  });

  it('keeps a host method that failed as the error the host sent', async () => {
    pair.host.onRequest('pages.context', () => {
      throw new Error('The page could not be loaded');
    });
    const client = await init();

    const failure = await client.query('pages.context').catch((error) => error);
    expect(failure).toBeInstanceOf(CoreError);
    expect(failure).toMatchObject({
      code: ErrorCode.EXECUTION_ERROR,
      message: expect.stringContaining('The page could not be loaded'),
      action: 'pages.context:query',
    });
  });

  // The three answers a host without URL state gives, by host version.
  it.each([
    ['has no handler for it (host-sdk 2.6.1 and later)', () => {}],
    [
      'passes it to the old API route (before host-sdk 2.6.1)',
      (host: ReleasedHost['host']) =>
        host.onRequest('*', (message: any) => {
          throw new Error(`No schema available for key: ${message.action}`);
        }),
    ],
    [
      'answers with no data (before host-sdk 2.6.1)',
      (host: ReleasedHost['host']) => host.onRequest('*', () => undefined),
    ],
  ])('reports URL state as NOT_SUPPORTED when the host %s', async (_, setUp) => {
    setUp(pair.host);
    const client = await init();

    await expect(
      client.mutate('application.urlState', { params: { state: { tab: 'seo' } } }),
    ).rejects.toMatchObject({ code: ErrorCode.NOT_SUPPORTED, action: 'application.urlState' });
    await expect(client.query('application.urlState')).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
    });
  });

  it('reads and saves URL state in a host that has it', async () => {
    let saved: unknown = null;
    pair.host.onRequest('application.urlState', () => ({ state: saved }));
    pair.host.onRequest('application.urlState:mutation', (payload) => {
      saved = payload.state;
      return { ok: true };
    });
    const client = await init();

    await expect(
      client.mutate('application.urlState', { params: { state: { tab: 'seo' } } }),
    ).resolves.toEqual({ ok: true });
    await expect(client.query('application.urlState')).resolves.toEqual({ state: { tab: 'seo' } });
  });

  it('fetch() sends an API request through the host and gets the response back, bytes included', async () => {
    const seen: Array<Record<string, unknown>> = [];
    apiThroughHost(pair.host, seen);
    const client = await init();

    const response = await client.fetch(
      new Request('https://example.com/api/v1/sites?sitecoreContextId=ctx-1', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'sc-resource': 'app-value' },
        body: JSON.stringify({ name: 'Site' }),
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/json');
    await expect(response.json()).resolves.toEqual([{ id: 'site-1' }]);
    // What reached the host: the 0.x shape of host.request, unchanged.
    expect(seen).toEqual([
      {
        path: '/api/v1/sites?sitecoreContextId=ctx-1',
        method: 'POST',
        headers: { 'content-type': 'application/json', 'sc-resource': 'app-value' },
        body: '{"name":"Site"}',
        requiresAuth: true,
      },
    ]);
    expect(pair.toHost.at(-1)).toMatchObject({ type: 'request', action: 'host.request' });
  });

  it('fetch() resolves with an HTTP error of the API, and rejects when the host can’t call APIs', async () => {
    apiThroughHost(pair.host, [], 404);
    const client = await init();

    const response = await client.fetch(new Request('https://example.com/api/v1/sites/none'));
    expect(response.ok).toBe(false);
    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({ title: 'Not found' });

    // A host that was given no getAccessToken: the text host-sdk 2.6 and 2.7 throw.
    pair.host.onRequest('host.request', () => {
      throw new Error('Authentication required but getAccessToken method not provided.');
    });
    await expect(client.fetch(new Request('https://example.com/api/v1/sites'))).rejects.toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      action: 'host.request',
    });
  });

  it('setRoute() reaches the host as the client.route event it has always listened for', async () => {
    const routes: unknown[] = [];
    pair.host.on('client.route', (payload) => routes.push(payload));
    const client = await init();

    client.setRoute('/reports/42?tab=seo#summary');
    client.setRoute('/settings');
    await settle();

    expect(routes).toEqual([{ route: '/reports/42?tab=seo#summary' }, { route: '/settings' }]);
    expect(pair.toHost.filter((message) => message.type === 'event').map((message) => message.event)).toEqual([
      'client.route',
      'client.route',
    ]);
  });

  it('sends the top-bar items, as the host has no way to say it has no top bar', async () => {
    // A host without a top bar answers with an empty success.
    const received = vi.fn();
    pair.host.onRequest('host.setNavbarItems', received);
    await init({ navbarItems: NAVBAR });

    expect(received).toHaveBeenCalledExactlyOnceWith(NAVBAR);
  });

  it('receives each event the host emits through on(), under its wire name', async () => {
    const client = await init();
    const onContext = vi.fn();
    const onFields = vi.fn();
    const onLayout = vi.fn();
    const onRoute = vi.fn();
    client.on('pages.context', onContext);
    client.on('pages.content.fieldsUpdated', onFields);
    client.on('pages.content.layoutUpdated', onLayout);
    const offRoute = client.on('host.route', onRoute);

    const item = { itemId: 'item-1', language: 'en', itemVersion: 1 };
    pair.host.emit('pages.context', { pageInfo: { id: 'page-1' } });
    pair.host.emit('pages.content.fieldsUpdated', { ...item, fields: [{ fieldId: 'f1', value: 'v' }] });
    pair.host.emit('pages.content.layoutUpdated', { ...item, layout: { type: 'FINAL' } });
    pair.host.emit('host.route', { route: '/settings' });
    await settle();

    expect(onContext).toHaveBeenCalledExactlyOnceWith({ pageInfo: { id: 'page-1' } });
    expect(onFields).toHaveBeenCalledExactlyOnceWith({ ...item, fields: [{ fieldId: 'f1', value: 'v' }] });
    expect(onLayout).toHaveBeenCalledExactlyOnceWith({ ...item, layout: { type: 'FINAL' } });
    expect(onRoute).toHaveBeenCalledExactlyOnceWith({ route: '/settings' });

    // A removed listener gets nothing more.
    offRoute();
    pair.host.emit('host.route', { route: '/reports' });
    await settle();
    expect(onRoute).toHaveBeenCalledTimes(1);
  });

  it('watch() gets the current value, then each update, in order', async () => {
    let page = { pageInfo: { id: 'page-1' } };
    pair.host.onRequest('pages.context', () => page);
    const client = await init();
    const pages: unknown[] = [];
    client.watch('pages.context', (context) => pages.push(context.pageInfo?.id));
    await settle();

    for (const id of ['page-2', 'page-3']) {
      page = { pageInfo: { id } };
      pair.host.emit('pages.context', page);
    }
    await settle();

    expect(pages).toEqual(['page-1', 'page-2', 'page-3']);
    // One query, sent with the suffix every released host accepts.
    expect(pair.toHost.filter((message) => message.type === 'request').map((m) => m.action)).toEqual([
      'pages.context:query',
    ]);
  });

  it('watch() drops the answer when the host sent an update while it was working on it', async () => {
    // The host reads the page, the user moves on, and the answer still names the old page.
    pair.host.onRequest('pages.context', async () => {
      const answer = { pageInfo: { id: 'page-1' } };
      pair.host.emit('pages.context', { pageInfo: { id: 'page-2' } });
      return answer;
    });
    const client = await init();
    const pages: unknown[] = [];
    client.watch('pages.context', (context) => pages.push(context.pageInfo?.id));
    await settle();

    expect(pages).toEqual(['page-2']);
  });

  it('watch() gives the app the page of an update the host sent before the app was connected', async () => {
    // A host on protocol 1 does not keep such an update for later: the client drops it, with a
    // warning. Asking after the handshake is what gets the app the value.
    pair.host.onRequest('pages.context', () => ({ pageInfo: { id: 'page-1' } }));
    const client = ClientSDK.create({ target: pair.target, origin: HOST_ORIGIN });
    const pages: unknown[] = [];
    client.watch('pages.context', (context) => pages.push(context.pageInfo?.id));
    pair.host.emit('pages.context', { pageInfo: { id: 'page-1' } });
    await settle();
    expect(pages).toEqual([]);
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('Ignoring event "pages.context"'));

    await client.connect();
    await settle();
    expect(pages).toEqual(['page-1']);
    client['coreSdk'].destroy();
  });

  it('keeps a listener that was added before connect(), and delivers what the host sends afterwards', async () => {
    const client = ClientSDK.create({ target: pair.target, origin: HOST_ORIGIN });
    const onLayout = vi.fn();
    client.on('pages.content.layoutUpdated', onLayout);
    await client.connect();

    const layout = { itemId: 'item-1', language: 'en', itemVersion: 1, layout: { type: 'SHARED' } };
    pair.host.emit('pages.content.layoutUpdated', layout);
    await settle();

    expect(onLayout).toHaveBeenCalledExactlyOnceWith(layout);
    client['coreSdk'].destroy();
  });

  it('connects without an origin: the host is on a production Sitecore domain', async () => {
    const client = await ClientSDK.init({ target: pair.target });

    await expect(client.query('application.context')).resolves.toEqual(APP_CONTEXT);
    // The init went out before the host was known; everything after it goes to the host's origin.
    expect(pair.toHost[0]).toMatchObject({ type: 'handshake' });
  });

  it('does not connect to that host when the app names another one', async () => {
    await expect(
      ClientSDK.init({ target: pair.target, origin: 'https://portal.sitecorecloud.io', timeout: 100 }),
    ).rejects.toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });
  });

  it('watch() reports a host without the value through onError, as NOT_SUPPORTED', async () => {
    pair.host.onRequest('pages.context', () => {
      throw new Error('getPagesContext method is not implemented.');
    });
    const client = await init();
    const onError = vi.fn();
    client.watch('pages.context', vi.fn(), { onError });
    await settle();

    expect(onError).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ code: ErrorCode.NOT_SUPPORTED, action: 'pages.context' }),
    );
  });
});

describe.each(RELEASED_HOST_CORES.filter((released) => released.handshakeV2))(
  'client 1.0 in a protocol-2 host on $label',
  (released) => {
    let pair: ReleasedHost;

    function start(handshake: HostHandshake = BRIDGE_HANDSHAKE) {
      pair = releasedHost(released.CoreSDK, handshake);
      pair.start();
      pair.attach();
      pair.host.onRequest('application.context', () => APP_CONTEXT);
      return (config: Partial<Parameters<typeof ClientSDK.init>[0]> = {}) =>
        ClientSDK.init({ target: pair.target, origin: HOST_ORIGIN, ...config });
    }

    beforeEach(quietConsole);

    afterEach(() => {
      resetInit();
      pair.close();
      vi.restoreAllMocks();
    });

    it('reports the host’s protocol, version and capabilities', async () => {
      const client = await start()();

      expect(client.host).toEqual({
        protocol: 2,
        version: '2.8.0',
        capabilities: BRIDGE_HANDSHAKE.capabilities,
      });
      expect(client.supports('pages.context')).toBe(true);
      expect(client.supports('pages.context:mutation')).toBe(false);
      expect(client.supports('application.urlState')).toBe(false);
      expect(pair.host.getPeer!()).toMatchObject({ protocol: 2, sdk: { name: 'client' } });
    });

    it('fails an action the host does not list with NOT_SUPPORTED, without asking the host', async () => {
      const client = await start()();
      const sent = pair.toHost.length;

      await expect(client.closeApp()).rejects.toMatchObject({
        code: ErrorCode.NOT_SUPPORTED,
        action: 'pages.closeApp',
      });
      await expect(
        client.mutate('application.urlState', { params: { state: { tab: 'seo' } } }),
      ).rejects.toMatchObject({ code: ErrorCode.NOT_SUPPORTED, action: 'application.urlState' });
      await expect(client.query('application.urlState')).rejects.toMatchObject({
        code: ErrorCode.NOT_SUPPORTED,
      });

      await settle();
      expect(pair.toHost.length).toBe(sent);
    });

    it('asks the host for the actions it lists, with or without a suffix', async () => {
      const init = start();
      pair.host.onRequest('pages.context', () => ({ pageInfo: { id: 'page-1' } }));
      pair.host.onRequest('pages.getValue', () => 'value');
      const client = await init();

      await expect(client.query('pages.context')).resolves.toEqual({ pageInfo: { id: 'page-1' } });
      await expect(client.getValue()).resolves.toBe('value');
    });

    it('fetch() sends an API request through a host that lists host.request', async () => {
      const init = start();
      const seen: Array<Record<string, unknown>> = [];
      apiThroughHost(pair.host, seen);
      const client = await init();

      expect(client.supports('host.request')).toBe(true);
      const response = await client.fetch(new Request('https://example.com/api/v1/sites?sitecoreContextId=ctx-1'));

      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual([{ id: 'site-1' }]);
      expect(seen).toEqual([
        { path: '/api/v1/sites?sitecoreContextId=ctx-1', method: 'GET', headers: {}, body: undefined, requiresAuth: true },
      ]);
    });

    it('fetch() fails with NOT_SUPPORTED, without asking, in a host that lists no host.request', async () => {
      const init = start({ ...BRIDGE_HANDSHAKE, capabilities: ['application.context'] });
      const client = await init();
      const sent = pair.toHost.length;

      await expect(client.fetch(new Request('https://example.com/api/v1/sites'))).rejects.toMatchObject({
        code: ErrorCode.NOT_SUPPORTED,
        action: 'host.request',
      });
      await settle();
      expect(pair.toHost.length).toBe(sent);
    });

    it('passes the host’s own NOT_SUPPORTED on, with its suggestion', async () => {
      const init = start();
      // The mutation of a key the host lists only the query of: the host refuses it.
      pair.host.onRequest('pages.context:mutation', () => {
        throw new released.CoreError('NOT_SUPPORTED', '"pages.context" is not supported here.', undefined, {
          action: 'pages.context',
          suggestion: 'This host was not given "updatePageContext" in HostSDK.init.',
        });
      });
      const client = await init();

      await expect(
        client.mutate('pages.context', { params: { itemId: 'page-2' } }),
      ).rejects.toMatchObject({
        code: ErrorCode.NOT_SUPPORTED,
        suggestion: 'This host was not given "updatePageContext" in HostSDK.init.',
      });
    });

    it('does not send top-bar items to a host that lists no top bar', async () => {
      const init = start();
      const received = vi.fn();
      pair.host.onRequest('host.setNavbarItems', received);
      await init({ navbarItems: NAVBAR });
      await settle();

      expect(received).not.toHaveBeenCalled();
    });

    it('sends top-bar items to a host that lists the top bar', async () => {
      const init = start({
        ...BRIDGE_HANDSHAKE,
        capabilities: [...BRIDGE_HANDSHAKE.capabilities!, 'host.setNavbarItems'],
      });
      const received = vi.fn();
      pair.host.onRequest('host.setNavbarItems', received);
      await init({ navbarItems: NAVBAR });

      expect(received).toHaveBeenCalledExactlyOnceWith(NAVBAR);
    });
  },
);
