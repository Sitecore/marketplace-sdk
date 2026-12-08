import { afterEach, beforeEach, describe, expect, test, vi, Mock } from 'vitest';
import { PostMessageBridge } from '../post-message';
import { CoreError, ErrorCode } from '../errors';
import { PROTOCOL_VERSION } from '../constants';
import { source } from './shared';

const targetOrigin = 'https://host.sitecorecloud.io';
const selfOrigin = 'https://app.example.com';

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

function dispatch(data: Record<string, unknown>, origin = targetOrigin): void {
  window.dispatchEvent(new MessageEvent('message', { data: { source, ...data }, origin }));
}

function lastSent(target: Window): any {
  const calls = (target.postMessage as Mock).mock.calls;
  return calls[calls.length - 1]?.[0];
}

function hostResponse(id: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    type: 'handshake',
    event: 'handshake:response',
    handshakeType: 'response',
    sdkType: 'host',
    success: true,
    version: '1',
    timestamp: Date.now(),
    ...extra,
  };
}

function clientInit(id: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    type: 'handshake',
    event: 'handshake:init',
    handshakeType: 'request',
    sdkType: 'client',
    version: '1',
    timestamp: Date.now(),
    ...extra,
  };
}

describe('handshake v2 fields', () => {
  let target: Window;
  let bridge: PostMessageBridge;

  beforeEach(() => {
    target = { postMessage: vi.fn() } as unknown as Window;
    bridge = new PostMessageBridge({ target, targetOrigin, selfOrigin, debug: false });
  });

  afterEach(() => bridge.destroy());

  describe('client', () => {
    test('sends no new fields when none are configured, as before', async () => {
      bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      const connected = bridge.connect();
      const init = lastSent(target);
      expect(init).not.toHaveProperty('protocol');
      expect(init).not.toHaveProperty('sdk');

      dispatch(hostResponse(init.id));
      await connected;
      expect(bridge.getPeer()).toEqual({ protocol: 1, capabilities: [] });
    });

    test('sends its protocol and SDK, and reads the host’s', async () => {
      bridge.initialize({
        type: 'client',
        targetOrigin,
        selfOrigin,
        version: '1',
        protocol: PROTOCOL_VERSION,
        sdk: { name: 'client', version: '1.0.0' },
      });
      const onHandshake = vi.fn();
      bridge.onHandshake(onHandshake);

      const connected = bridge.connect();
      const init = lastSent(target);
      expect(init).toMatchObject({ protocol: 2, sdk: { name: 'client', version: '1.0.0' } });

      const host = {
        protocol: 2,
        sdk: { name: 'host-sdk', version: '2.7.0' },
        capabilities: ['application.urlState', 'host.request'],
      };
      dispatch(hostResponse(init.id, host));
      await connected;

      expect(bridge.getPeer()).toEqual(host);
      expect(onHandshake).toHaveBeenCalledTimes(1);
      expect(onHandshake).toHaveBeenCalledWith(host);

      // A late response to a retried init doesn't report a second handshake.
      dispatch(hostResponse(init.id, host));
      await tick();
      expect(onHandshake).toHaveBeenCalledTimes(1);
    });

    test('counts the client as connected when its handshake handlers run', async () => {
      bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      let connectedInHandler: boolean | undefined;
      bridge.onHandshake(() => {
        connectedInHandler = bridge.isConnected();
      });
      const connected = bridge.connect();
      dispatch(hostResponse(lastSent(target).id));
      await connected;
      expect(connectedInHandler).toBe(true);
    });

    test('ignores malformed handshake fields', async () => {
      bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      const connected = bridge.connect();
      dispatch(
        hostResponse(lastSent(target).id, {
          protocol: '2',
          sdk: { name: 7 },
          capabilities: ['host.request', 3, null],
        }),
      );
      await connected;
      expect(bridge.getPeer()).toEqual({ protocol: 1, capabilities: ['host.request'] });
    });

    test('a throwing handshake handler does not stop the connection', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      bridge.onHandshake(() => {
        throw new Error('boom');
      });
      const removed = vi.fn();
      const off = bridge.onHandshake(removed);
      off();
      off();

      const connected = bridge.connect();
      dispatch(hostResponse(lastSent(target).id));
      await expect(connected).resolves.toBeUndefined();
      expect(bridge.isConnected()).toBe(true);
      expect(removed).not.toHaveBeenCalled();
      expect(error).toHaveBeenCalled();
      error.mockRestore();
    });
  });

  describe('host', () => {
    const hostConfig = {
      type: 'host' as const,
      targetOrigin,
      selfOrigin,
      version: '1',
      protocol: PROTOCOL_VERSION,
      sdk: { name: 'host-sdk', version: '2.7.0' },
      capabilities: ['application.urlState', 'pages.reloadCanvas'],
    };

    test('answers without new fields when none are configured, as before', async () => {
      bridge.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
      dispatch(clientInit('h1'));
      await tick();
      const response = lastSent(target);
      expect(response).toMatchObject({ id: 'h1', handshakeType: 'response', success: true });
      expect(response).not.toHaveProperty('protocol');
      expect(response).not.toHaveProperty('sdk');
      expect(response).not.toHaveProperty('capabilities');
    });

    test('sends its protocol, SDK and capabilities, and reports each handshake', async () => {
      bridge.initialize(hostConfig);
      const onHandshake = vi.fn();
      bridge.onHandshake(onHandshake);

      dispatch(clientInit('h1', { protocol: 2, sdk: { name: 'client', version: '1.0.0' } }));
      await tick();
      expect(lastSent(target)).toMatchObject({
        id: 'h1',
        protocol: 2,
        sdk: { name: 'host-sdk', version: '2.7.0' },
        capabilities: ['application.urlState', 'pages.reloadCanvas'],
      });
      expect(bridge.getPeer()).toEqual({
        protocol: 2,
        sdk: { name: 'client', version: '1.0.0' },
        capabilities: [],
      });

      // The app reloads in its iframe and handshakes again, this time as a 0.x client.
      dispatch(clientInit('h2'));
      await tick();
      expect(onHandshake).toHaveBeenCalledTimes(2);
      expect(onHandshake).toHaveBeenLastCalledWith({ protocol: 1, capabilities: [] });
      expect(bridge.getPeer()).toEqual({ protocol: 1, capabilities: [] });
    });

    test('ignores capabilities in a client init', async () => {
      bridge.initialize(hostConfig);
      dispatch(clientInit('h1', { capabilities: ['host.request'] }));
      await tick();
      expect(bridge.getPeer()).toEqual({ protocol: 1, capabilities: [] });
    });

    test('answers a handshake buffered before the iframe was ready', async () => {
      const listening = new PostMessageBridge({ targetOrigin, selfOrigin, debug: false });
      try {
        listening.initialize(hostConfig);
        const onHandshake = vi.fn();
        listening.onHandshake(onHandshake);
        dispatch(clientInit('h1', { protocol: 2, sdk: { name: 'client', version: '1.0.0' } }));
        await tick();
        expect(onHandshake).not.toHaveBeenCalled();

        listening.setTarget(target);
        expect(lastSent(target)).toMatchObject({ id: 'h1', protocol: 2, capabilities: hostConfig.capabilities });
        expect(onHandshake).toHaveBeenCalledWith({
          protocol: 2,
          sdk: { name: 'client', version: '1.0.0' },
          capabilities: [],
        });
      } finally {
        listening.destroy();
      }
    });

    test('forgets the peer on destroy', async () => {
      bridge.initialize(hostConfig);
      dispatch(clientInit('h1'));
      await tick();
      expect(bridge.getPeer()).not.toBeNull();
      bridge.destroy();
      expect(bridge.getPeer()).toBeNull();
    });
  });
});

describe('error context across the bridge', () => {
  let target: Window;
  let bridge: PostMessageBridge;

  beforeEach(() => {
    target = { postMessage: vi.fn() } as unknown as Window;
    bridge = new PostMessageBridge({ target, targetOrigin, selfOrigin, debug: false });
  });

  afterEach(() => bridge.destroy());

  const request = (action: string) =>
    dispatch({ id: 'r1', type: 'request', action, payload: undefined, timestamp: Date.now() });

  test('the host sends the suggestion and action of a CoreError', async () => {
    bridge.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
    bridge.onRequest('pages.reloadCanvas', () => {
      throw CoreError.notSupported('pages.reloadCanvas', 'Check client.supports() first.');
    });
    request('pages.reloadCanvas');
    await tick();
    expect(lastSent(target)).toMatchObject({
      id: 'r1',
      success: false,
      error: {
        code: ErrorCode.NOT_SUPPORTED,
        message: '"pages.reloadCanvas" is not supported here.',
        suggestion: 'Check client.supports() first.',
        action: 'pages.reloadCanvas',
      },
    });
  });

  test('only string context crosses, and plain errors carry none', async () => {
    bridge.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
    bridge.onRequest('a', () => {
      const error = new CoreError(ErrorCode.EXECUTION_ERROR, 'failed');
      (error as any).suggestion = { secret: 'x' };
      throw error;
    });
    bridge.onRequest('b', () => {
      throw new Error('plain');
    });

    request('a');
    await tick();
    expect(lastSent(target).error).not.toHaveProperty('suggestion');

    request('b');
    await tick();
    expect(lastSent(target).error).toEqual({ code: ErrorCode.EXECUTION_ERROR, message: 'plain' });
  });

  test('an action with no handler gets METHOD_NOT_FOUND naming the action', async () => {
    bridge.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
    request('xmc.publishing.publish');
    await tick();
    expect(lastSent(target)).toMatchObject({
      id: 'r1',
      success: false,
      error: { code: ErrorCode.METHOD_NOT_FOUND, action: 'xmc.publishing.publish' },
    });
  });

  test('the client puts the suggestion and action on the rejected CoreError', async () => {
    bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
    (bridge as any).connected = true;

    const pending = bridge.request('pages.reloadCanvas').catch((error) => error);
    dispatch({
      id: lastSent(target).id,
      type: 'response',
      success: false,
      error: {
        code: ErrorCode.NOT_SUPPORTED,
        message: 'not here',
        suggestion: 'Check client.supports() first.',
        action: 'pages.reloadCanvas',
      },
      timestamp: Date.now(),
    });
    const error = await pending;
    expect(error).toBeInstanceOf(CoreError);
    expect(error).toMatchObject({
      code: ErrorCode.NOT_SUPPORTED,
      suggestion: 'Check client.supports() first.',
      action: 'pages.reloadCanvas',
    });
  });

  test('the client drops non-string context', async () => {
    bridge.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
    (bridge as any).connected = true;

    const pending = bridge.request('x').catch((error) => error);
    dispatch({
      id: lastSent(target).id,
      type: 'response',
      success: false,
      error: { code: ErrorCode.EXECUTION_ERROR, message: 'failed', suggestion: 42, action: {} },
      timestamp: Date.now(),
    });
    const error = await pending;
    expect(error).not.toHaveProperty('suggestion');
    expect(error).not.toHaveProperty('action');
  });
});

describe('debug switch', () => {
  let debug: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
  });

  afterEach(() => debug.mockRestore());

  const run = (config: { debug?: boolean }) => {
    const target = { postMessage: vi.fn() } as unknown as Window;
    const bridge = new PostMessageBridge({ target, targetOrigin, selfOrigin, ...config });
    bridge.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
    dispatch(clientInit('h1', { sdk: { name: 'client', version: '1.0.0' } }));
    bridge.destroy();
  };

  test('debug: false keeps core quiet', () => {
    run({ debug: false });
    expect(debug).not.toHaveBeenCalled();
  });

  test('unset keeps the 0.5 output', () => {
    run({});
    expect(debug).toHaveBeenCalled();
  });

  test('debug: true logs', () => {
    run({ debug: true });
    expect(debug).toHaveBeenCalled();
  });
});
