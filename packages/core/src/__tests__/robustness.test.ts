import { afterEach, describe, expect, test, vi, Mock } from 'vitest';
import { PostMessageBridge } from '../post-message';
import { CoreError, ErrorCode } from '../errors';
import { isSecureOrigin } from '../allowed-origins';
import type { CoreSDKConfig } from '../types';
import { source } from './shared';

const targetOrigin = 'https://host.sitecorecloud.io';
const selfOrigin = 'https://app.example.com';

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

function dispatch(data: unknown, origin = targetOrigin): void {
  window.dispatchEvent(new MessageEvent('message', { data, origin }));
}

function sdkMessage(data: Record<string, unknown>) {
  return { source, timestamp: Date.now(), ...data };
}

function hostResponse(id: string) {
  return sdkMessage({
    id,
    type: 'handshake',
    event: 'handshake:response',
    handshakeType: 'response',
    sdkType: 'host',
    success: true,
    version: '1',
  });
}

let bridge: PostMessageBridge | undefined;
let target: Window;

function client(config: Partial<CoreSDKConfig> = {}): PostMessageBridge {
  target = { postMessage: vi.fn() } as unknown as Window;
  bridge = new PostMessageBridge({ target, targetOrigin, selfOrigin, ...config });
  bridge.initialize({ type: 'client', targetOrigin: bridge['config'].targetOrigin, selfOrigin, version: '1' });
  return bridge;
}

const sent = () => (target.postMessage as Mock).mock.calls.map(([message]) => message);
const inits = () => sent().filter((message) => message.type === 'handshake');

afterEach(() => {
  bridge?.destroy();
  bridge = undefined;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('destroy()', () => {
  test('rejects the requests that still wait for an answer', async () => {
    const app = client();
    const connected = app.connect();
    dispatch(hostResponse(inits()[0].id));
    await connected;

    const first = app.request('pages.context:query').catch((error) => error);
    const second = app.request('host.state:query').catch((error) => error);
    app.destroy();

    for (const [pending, action] of [[first, 'pages.context:query'], [second, 'host.state:query']] as const) {
      const error = await pending;
      expect(error).toBeInstanceOf(CoreError);
      expect(error).toMatchObject({
        code: ErrorCode.NOT_CONNECTED,
        message: '[client SDK] SDK destroyed',
        action,
      });
    }
    expect(app['pendingRequests'].size).toBe(0);
  });

  test('leaves no timer behind, and a late timeout changes nothing', async () => {
    vi.useFakeTimers();
    const app = client({ timeout: 1000 });
    const connected = app.connect();
    dispatch(hostResponse(inits()[0].id));
    await connected;

    const pending = app.request('pages.context:query').catch((error) => error);
    app.destroy();
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(5000);

    expect(await pending).toMatchObject({ code: ErrorCode.NOT_CONNECTED });
  });

  test('rejects a connect() that still waits for the host, and stops sending inits', async () => {
    vi.useFakeTimers();
    const app = client();
    const connected = app.connect().catch((error) => error);
    await vi.advanceTimersByTimeAsync(4100);
    expect(inits()).toHaveLength(2);

    app.destroy();
    const error = await connected;
    expect(error).toMatchObject({ code: ErrorCode.NOT_CONNECTED, message: '[client SDK] SDK destroyed' });

    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(60000);
    expect(inits()).toHaveLength(2);
    expect(app.isConnected()).toBe(false);
  });

  test('does nothing more when nothing is pending, and can be called twice', () => {
    const app = client();
    expect(() => {
      app.destroy();
      app.destroy();
    }).not.toThrow();
  });
});

describe('the handshake uses the configured timeout', () => {
  test.each([
    [undefined, 30000, 8],
    [10000, 10000, 3],
    [5000, 5000, 2],
    [1000, 1000, 1],
  ])('timeout %s: fails after %i ms, having sent %i inits', async (timeout, failsAfter, initCount) => {
    vi.useFakeTimers();
    const app = client({ timeout });
    const failed = vi.fn();
    app.connect().catch(failed);

    await vi.advanceTimersByTimeAsync(failsAfter - 1);
    expect(failed).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);

    expect(failed).toHaveBeenCalledTimes(1);
    expect(failed.mock.calls[0][0]).toMatchObject({
      code: ErrorCode.HANDSHAKE_FAILED,
      message: `[client SDK] No host answered the handshake within ${failsAfter} ms`,
      details: { timeoutMs: failsAfter },
    });
    expect(inits()).toHaveLength(initCount);
    // Every init has its own ID, so the host's answer can be matched.
    expect(new Set(inits().map((init) => init.id)).size).toBe(initCount);

    // Nothing is sent after the failure.
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(60000);
    expect(inits()).toHaveLength(initCount);
  });

  test('an answer after several inits completes the handshake once and stops the timers', async () => {
    vi.useFakeTimers();
    const app = client();
    const onHandshake = vi.fn();
    app.onHandshake(onHandshake);
    const connected = app.connect();
    await vi.advanceTimersByTimeAsync(12100);
    expect(inits()).toHaveLength(4);

    // The host answers every init it got.
    for (const init of inits()) dispatch(hostResponse(init.id));
    await connected;

    expect(app.isConnected()).toBe(true);
    expect(onHandshake).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(60000);
    expect(inits()).toHaveLength(4);
  });

  test('a second connect() joins the handshake in progress', async () => {
    const app = client();
    const first = app.connect();
    const second = app.connect();
    expect(inits()).toHaveLength(1);

    dispatch(hostResponse(inits()[0].id));
    await Promise.all([first, second]);
    expect(app.isConnected()).toBe(true);
  });

  test('a connect() after a failed one starts a new handshake', async () => {
    vi.useFakeTimers();
    const app = client({ timeout: 1000 });
    const failed = app.connect().catch((error) => error);
    await vi.advanceTimersByTimeAsync(1000);
    expect(await failed).toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });

    const connected = app.connect();
    expect(inits()).toHaveLength(2);
    dispatch(hostResponse(inits()[1].id));
    await connected;
    expect(app.isConnected()).toBe(true);
  });
});

describe('a failed handshake stays failed', () => {
  function request(id: string, action: string) {
    return sdkMessage({ id, type: 'request', action });
  }

  test('an answer that arrives after the timeout does not connect the client', async () => {
    vi.useFakeTimers();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const app = client({ timeout: 5000 });
    const onHandshake = vi.fn();
    app.onHandshake(onHandshake);
    const failed = app.connect().catch((error) => error);
    await vi.advanceTimersByTimeAsync(5000);
    expect(await failed).toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });
    const before = sent().length;

    // The host answers every init it buffered, once the iframe has loaded.
    for (const init of inits()) dispatch(hostResponse(init.id));
    // host-sdk 2.8 then asks the page whether it is connected.
    dispatch(request('r1', 'host.ping'));
    await vi.advanceTimersByTimeAsync(10);

    expect(app.isConnected()).toBe(false);
    expect(app.getPeer()).toBeNull();
    expect(onHandshake).not.toHaveBeenCalled();
    // No answer to the ping: the host must not count this page as connected.
    expect(sent().length).toBe(before);
    await expect(app.request('pages.context:query')).rejects.toMatchObject({ code: ErrorCode.NOT_CONNECTED });
  });

  test('a later success: true does not undo a refusal', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const app = client();
    const failed = app.connect().catch((error) => error);
    const init = inits()[0];
    dispatch({ ...hostResponse(init.id), success: false, error: { code: 'X', message: 'not here' } });
    expect(await failed).toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });

    dispatch(hostResponse(init.id));
    await tick();
    expect(app.isConnected()).toBe(false);
  });

  test('two connect() calls that fail together get the SDK prefix once', async () => {
    vi.useFakeTimers();
    const app = client({ timeout: 1000 });
    const first = app.connect().catch((error) => error);
    const second = app.connect().catch((error) => error);
    await vi.advanceTimersByTimeAsync(1000);

    const message = '[client SDK] No host answered the handshake within 1000 ms';
    expect((await first).message).toBe(message);
    expect((await second).message).toBe(message);
  });
});

describe('messages that are not SDK messages', () => {
  test.each([
    ['null', null],
    ['undefined', undefined],
    ['a string', 'sitecore-marketplace-sdk'],
    ['a number', 42],
    ['a boolean', true],
    ['an array', [1, 2]],
    ['an object without a source', { type: 'request', action: 'x' }],
    ['an object of another library', { source: 'react-devtools-bridge', payload: {} }],
  ])('%s is ignored without an error or a log line', (_, data) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const app = client();
    const handled = vi.fn();
    app.on('pages.context', handled);

    // From the expected origin and from a foreign one.
    expect(() => dispatch(data)).not.toThrow();
    expect(() => dispatch(data, 'https://other.example')).not.toThrow();

    expect(handled).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    expect(sent()).toEqual([]);
  });
});

describe('origins: https only, and http for a page on this machine', () => {
  test.each([
    ['https://pages.sitecorecloud.io', true],
    ['https://app.example.com:8443', true],
    ['http://localhost:3000', true],
    ['http://localhost', true],
    ['http://app.localhost:5173', true],
    ['http://127.0.0.1:4200', true],
    ['http://[::1]:3000', true],
    ['http://pages.sitecorecloud.io', false],
    ['http://192.168.1.20:3000', false],
    ['http://localhost.example.com', false],
    ['http://notlocalhost', false],
    ['ws://localhost:3000', false],
    ['file:///C:/app/index.html', false],
    ['null', false],
    ['', false],
    ['not a url', false],
  ])('%s -> %s', (origin, allowed) => {
    expect(isSecureOrigin(origin)).toBe(allowed);
  });

  test('initialize() rejects an http origin that is not on this machine', () => {
    target = { postMessage: vi.fn() } as unknown as Window;
    bridge = new PostMessageBridge({ target, targetOrigin: 'http://pages.example.com', selfOrigin });

    let error: unknown;
    try {
      bridge.initialize({ type: 'client', targetOrigin: 'http://pages.example.com', selfOrigin, version: '1' });
    } catch (e) {
      error = e;
    }
    expect(error).toBeInstanceOf(CoreError);
    expect(error).toMatchObject({
      code: ErrorCode.INVALID_ORIGIN,
      message: expect.stringContaining('must use https:'),
      details: { origin: 'http://pages.example.com' },
    });
  });

  test('a host accepts an app that runs on http://localhost', async () => {
    const appOrigin = 'http://localhost:3000';
    target = { postMessage: vi.fn() } as unknown as Window;
    bridge = new PostMessageBridge({ target, targetOrigin: appOrigin, selfOrigin: targetOrigin });
    bridge.initialize({ type: 'host', targetOrigin: appOrigin, selfOrigin: targetOrigin, version: '1' });
    const routes = vi.fn();
    bridge.on('client.route', routes);

    dispatch(sdkMessage({ id: 'e1', type: 'event', event: 'client.route', payload: { route: '/a' } }), appOrigin);
    expect(routes).toHaveBeenCalledWith({ route: '/a' });
  });

  test('a client without an origin trusts a Sitecore host over https, not over http', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const app = client({ targetOrigin: undefined });
    const connected = app.connect();
    const init = inits()[0];

    dispatch(hostResponse(init.id), 'http://pages.sitecorecloud.io');
    await tick();
    expect(app.isConnected()).toBe(false);
    expect(app['config'].targetOrigin).toBeUndefined();

    dispatch(hostResponse(init.id), 'https://pages.sitecorecloud.io');
    await connected;
    expect(app.isConnected()).toBe(true);
    expect(app['config'].targetOrigin).toBe('https://pages.sitecorecloud.io');
  });
});
