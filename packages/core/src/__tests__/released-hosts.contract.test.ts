import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
// The core that host-sdk 2.6.0 and 2.7.0 bundle, as deployed hosts run it.
import * as core050 from 'core-0.5.0';
import { CoreSDK, ErrorCode, PROTOCOL_VERSION } from '../index';
import {
  APP_ORIGIN,
  HOST_ORIGIN,
  releasedHost,
  settle,
  type HostHandshake,
  type ReleasedCoreClass,
  type ReleasedHost,
} from './released-host';

/**
 * Core 1.0 as a client against the host side of released cores: not a simulation of their
 * messages, the released code itself. A deployed host keeps its bundled core until its team
 * upgrades, so every row here is a pair that meets in production.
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

/** What host-sdk 2.8 sends in its handshake. */
const BRIDGE_HANDSHAKE: HostHandshake = {
  protocol: 2,
  sdk: { name: 'host-sdk', version: '2.8.0' },
  capabilities: ['application.context', 'pages.context', 'pages.context:mutation', 'host.request'],
};

/** The client under test, set up as the client SDK 1.0 sets it up. */
function startClient(pair: ReleasedHost, timeout?: number): CoreSDK {
  const client = new CoreSDK({
    target: pair.target,
    targetOrigin: HOST_ORIGIN,
    selfOrigin: APP_ORIGIN,
    timeout,
    debug: false,
  });
  client.initialize({
    type: 'client',
    targetOrigin: HOST_ORIGIN,
    selfOrigin: APP_ORIGIN,
    version: '1',
    protocol: PROTOCOL_VERSION,
    sdk: { name: 'client', version: '1.0.0' },
  });
  return client;
}

describe.each(RELEASED_HOST_CORES)('a core 1.0 client in a host on $label', (released) => {
  let pair: ReleasedHost;
  let client: CoreSDK | undefined;

  beforeEach(() => {
    vi.spyOn(console, 'debug').mockImplementation(() => {});
    pair = releasedHost(released.CoreSDK);
  });

  afterEach(() => {
    client?.destroy();
    client = undefined;
    pair.close();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  /** A host that is listening, with its iframe window known, and a connected client. */
  async function connect(): Promise<CoreSDK> {
    pair.start();
    pair.attach();
    client = startClient(pair);
    await client.connect();
    return client;
  }

  test('connects, and reads a host that sends no protocol as protocol 1', async () => {
    const app = await connect();

    expect(app.isConnected()).toBe(true);
    expect(app.getPeer()).toEqual({ protocol: 1, capabilities: [] });
    // The host answered an init that carries the handshake v2 fields, and echoed its ID.
    expect(pair.toHost[0]).toMatchObject({
      type: 'handshake',
      handshakeType: 'request',
      version: '1',
      protocol: 2,
      sdk: { name: 'client', version: '1.0.0' },
    });
    expect(pair.toApp[0]).toMatchObject({
      type: 'handshake',
      handshakeType: 'response',
      id: pair.toHost[0].id,
      success: true,
    });
  });

  test('connects to a host that hears the handshake before it has the iframe window', async () => {
    pair.start();
    client = startClient(pair);
    const connected = client.connect();
    await settle();
    expect(client.isConnected()).toBe(false);

    pair.attach();
    await connected;
    expect(client.isConnected()).toBe(true);
  });

  test('connects on a repeated handshake when the host starts after the app', async () => {
    vi.useFakeTimers();
    client = startClient(pair);
    const connected = client.connect();
    // Nobody listens yet: the first init is lost.
    await vi.advanceTimersByTimeAsync(1000);
    pair.start();
    pair.attach();
    await vi.advanceTimersByTimeAsync(5000);
    await connected;

    expect(client.isConnected()).toBe(true);
    const inits = pair.toHost.filter((message) => message.type === 'handshake');
    expect(inits.length).toBeGreaterThan(1);
    // The host answered a later init, with that init's ID.
    expect(inits.slice(1).map((init) => init.id)).toContain(pair.toApp[0].id);
  });

  test('gets the answer to a request, with or without a suffix on the action', async () => {
    const app = await connect();
    const seen: unknown[] = [];
    pair.host.onRequest('application.context', () => ({ id: 'app-1', url: 'https://app.example.com' }));
    pair.host.onRequest('pages.setValue', (payload) => {
      seen.push(payload);
    });

    // What `client.query('application.context')` and `client.setValue()` send.
    await expect(app.request('application.context:query')).resolves.toEqual({
      id: 'app-1',
      url: 'https://app.example.com',
    });
    await expect(app.request('pages.setValue', { value: 'a', canvasReload: true })).resolves.toBeUndefined();
    expect(seen).toEqual([{ value: 'a', canvasReload: true }]);
  });

  test('gets a failing host method as an error with the code and the message', async () => {
    const app = await connect();
    // What host-sdk 2.6 answers for a method the host app did not supply.
    pair.host.onRequest('pages.context', () => {
      throw new Error('getPagesContext method is not implemented.');
    });

    const error = await app.request('pages.context:query').catch((e) => e);
    expect(error).toMatchObject({
      name: 'CoreError',
      code: ErrorCode.EXECUTION_ERROR,
      message: expect.stringContaining('getPagesContext method is not implemented.'),
    });
  });

  test('gets METHOD_NOT_FOUND for an action the host has no handler for', async () => {
    const app = await connect();
    await expect(app.request('pages.unknown:query')).rejects.toMatchObject({
      name: 'CoreError',
      code: ErrorCode.METHOD_NOT_FOUND,
    });
  });

  test('receives the events the host emits, and the host receives the app’s', async () => {
    const app = await connect();
    const contexts = vi.fn();
    const routes = vi.fn();
    app.on('pages.context', contexts);
    pair.host.on('client.route', routes);

    pair.host.emit('pages.context', { pageInfo: { id: 'page-1' } });
    app.emit('client.route', { route: '/settings' });
    await settle();

    expect(contexts).toHaveBeenCalledExactlyOnceWith({ pageInfo: { id: 'page-1' } });
    expect(routes).toHaveBeenCalledExactlyOnceWith({ route: '/settings' });
  });

  // host-sdk 2.8 asks the page whether it is connected with a request no client handles.
  test('answers a host request it has no handler for with METHOD_NOT_FOUND, once connected', async () => {
    const app = await connect();
    await expect(pair.host.request('host.ping')).rejects.toMatchObject({
      code: ErrorCode.METHOD_NOT_FOUND,
    });
    expect(app.isConnected()).toBe(true);
  });

  test('does not answer a host request before its handshake is answered', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    pair.start();
    pair.attach();
    client = startClient(pair);
    const answered = vi.fn();
    pair.host.request('host.ping').then(answered, answered);
    await settle();

    expect(answered).not.toHaveBeenCalled();
    expect(pair.toHost).toEqual([]);
  });

  test('rejects the requests in flight when the app destroys its client', async () => {
    const app = await connect();
    pair.host.onRequest('host.state', () => new Promise(() => {}));
    const pending = app.request('host.state:query');
    await settle();
    app.destroy();

    await expect(pending).rejects.toMatchObject({ code: ErrorCode.NOT_CONNECTED });
  });
});

describe.each(RELEASED_HOST_CORES.filter((released) => released.handshakeV2))(
  'a core 1.0 client in a host that sends handshake v2 on $label',
  (released) => {
    let pair: ReleasedHost;
    let client: CoreSDK | undefined;

    beforeEach(() => {
      vi.spyOn(console, 'debug').mockImplementation(() => {});
      pair = releasedHost(released.CoreSDK, BRIDGE_HANDSHAKE);
      pair.start();
      pair.attach();
      client = startClient(pair);
    });

    afterEach(() => {
      client?.destroy();
      client = undefined;
      pair.close();
      vi.restoreAllMocks();
    });

    test('reads the host’s protocol, SDK and capabilities, and the host reads the client’s', async () => {
      await client!.connect();

      expect(client!.getPeer()).toEqual(BRIDGE_HANDSHAKE);
      expect(pair.host.getPeer!()).toEqual({
        protocol: 2,
        sdk: { name: 'client', version: '1.0.0' },
        capabilities: [],
      });
    });

    // host-sdk 2.8 checks the connection from its handshake handler: the request follows the
    // handshake response at once.
    test('answers the request a host sends from its handshake handler', async () => {
      const answered = vi.fn();
      pair.host.onHandshake!(() => {
        pair.host.request('host.ping').then(answered, answered);
      });
      await client!.connect();
      await settle();

      expect(answered).toHaveBeenCalledTimes(1);
      expect(answered.mock.calls[0][0]).toMatchObject({ code: ErrorCode.METHOD_NOT_FOUND });
    });

    test('gets NOT_SUPPORTED with the host’s suggestion and action', async () => {
      await client!.connect();
      // What host-sdk 2.8 answers for a method the host app did not supply.
      pair.host.onRequest('pages.reloadCanvas', () => {
        throw new released.CoreError('NOT_SUPPORTED', '"pages.reloadCanvas" is not supported here.', undefined, {
          action: 'pages.reloadCanvas',
          suggestion: 'This host was not given "reloadCanvas" in HostSDK.init.',
        });
      });

      const error = await client!.request('pages.reloadCanvas:mutation').catch((e) => e);
      expect(error).toMatchObject({
        name: 'CoreError',
        code: ErrorCode.NOT_SUPPORTED,
        action: 'pages.reloadCanvas',
        suggestion: 'This host was not given "reloadCanvas" in HostSDK.init.',
      });
    });

    test('gets the reason of a host error, and nothing else of its details', async () => {
      await client!.connect();
      pair.host.onRequest('application.urlState:mutation', () => {
        throw new released.CoreError('INVALID_REQUEST', 'The state is too large.', {
          reason: 'STATE_TOO_LARGE',
          headers: { authorization: 'Bearer secret' },
        });
      });

      const error = await client!.request('application.urlState:mutation', { state: {} }).catch((e) => e);
      expect(error).toMatchObject({ code: ErrorCode.INVALID_REQUEST, details: { reason: 'STATE_TOO_LARGE' } });
      expect(JSON.stringify(pair.toApp)).not.toContain('secret');
    });
  },
);
