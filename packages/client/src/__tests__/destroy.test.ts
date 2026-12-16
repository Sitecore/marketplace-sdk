import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import { flush, hostWindow, resetInit } from './test-client';

const PAGES = 'https://pages.sitecorecloud.io';

/** A client that `ClientSDK.init()` connected to a host that answers from `PAGES`. */
async function connected(options: Parameters<typeof ClientSDK.init>[0] = {}) {
  const host = hostWindow();
  const connecting = ClientSDK.init({ target: host.target, origin: PAGES, ...options });
  await flush();
  host.answer(PAGES);
  return { host, client: await connecting };
}

/** How many `message` listeners the page has, counted from the calls the SDK makes. */
function messageListeners() {
  const live = new Set<unknown>();
  const add = window.addEventListener.bind(window);
  const remove = window.removeEventListener.bind(window);
  vi.spyOn(window, 'addEventListener').mockImplementation((type: string, listener: unknown, ...rest: unknown[]) => {
    if (type === 'message') live.add(listener);
    return (add as (...args: unknown[]) => void)(type, listener, ...rest);
  });
  vi.spyOn(window, 'removeEventListener').mockImplementation((type: string, listener: unknown, ...rest: unknown[]) => {
    if (type === 'message') live.delete(listener);
    return (remove as (...args: unknown[]) => void)(type, listener, ...rest);
  });
  return live;
}

beforeEach(() => {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
});

afterEach(() => {
  resetInit();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('the window global of 0.x', () => {
  it('is not written by init(), create() or connect()', async () => {
    const { client } = await connected();
    const other = hostWindow();
    const second = ClientSDK.create({ target: other.target, origin: PAGES });
    const connecting = second.connect();
    await flush();
    other.answer(PAGES);
    await connecting;

    expect('sitecore_marketplace__clientSdk' in window).toBe(false);
    expect(Object.values(window as unknown as Record<string, unknown>)).not.toContain(client);
    second.destroy();
  });
});

describe('client.destroy()', () => {
  it('create, destroy and create again in one window leaves nothing behind', async () => {
    vi.useFakeTimers();
    const live = messageListeners();
    expect(live.size).toBe(0);

    const first = hostWindow();
    const connecting = ClientSDK.init({ target: first.target, origin: PAGES });
    await vi.advanceTimersByTimeAsync(0);
    first.answer(PAGES);
    const client = await connecting;
    expect(live.size).toBe(1);

    const onRoute = vi.fn();
    const onContext = vi.fn();
    client.on('host.route', onRoute);
    client.watch('pages.context', onContext);
    const pending = client.query('application.context');
    const failure = pending.catch((error) => error);

    client.destroy();

    // The page no longer listens, no timer is left, and what still waited has been rejected.
    expect(live.size).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
    expect(await failure).toMatchObject({ code: ErrorCode.NOT_CONNECTED, action: 'application.context:query' });
    first.emit(PAGES, 'host.route', { route: '/settings' });
    first.emit(PAGES, 'pages.context', { pageInfo: { id: 'page-1' } });
    expect(onRoute).not.toHaveBeenCalled();
    expect(onContext).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();

    // A new client in the same window connects and works.
    const second = hostWindow();
    const again = ClientSDK.init({ target: second.target, origin: PAGES });
    await vi.advanceTimersByTimeAsync(0);
    second.answer(PAGES);
    const next = await again;
    expect(next).not.toBe(client);
    expect(live.size).toBe(1);

    const answer = next.query('application.context');
    await vi.advanceTimersByTimeAsync(0);
    expect(second.requests().map(({ message }) => message.action)).toEqual(['application.context:query']);
    // The old host's window got nothing after the destroy.
    expect(first.requests().map(({ message }) => message.action)).toEqual([
      'pages.context:query',
      'application.context:query',
    ]);
    next.destroy();
    await expect(answer).rejects.toMatchObject({ code: ErrorCode.NOT_CONNECTED });
    expect(live.size).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('rejects a connect() that still waits for the host, without logging an error', async () => {
    const host = hostWindow();
    const connecting = ClientSDK.init({ target: host.target, origin: PAGES });
    const client = (ClientSDK as unknown as { initialized: { client: ClientSDK } }).initialized.client;
    await flush();

    client.destroy();

    await expect(connecting).rejects.toMatchObject({ code: ErrorCode.NOT_CONNECTED });
    expect(console.error).not.toHaveBeenCalled();
    // The host's answer comes too late, and connects nobody.
    host.answer(PAGES);
    await flush();
    expect(host.requests()).toEqual([]);
  });

  it('can be called again, and the functions on() and watch() returned still do nothing', async () => {
    const { client } = await connected();
    const off = client.on('host.route', vi.fn());
    const stop = client.watch('pages.context', vi.fn());

    client.destroy();

    expect(() => {
      client.destroy();
      off();
      stop();
    }).not.toThrow();
  });

  it('says nothing to a watch whose answer was still on its way', async () => {
    const { client } = await connected();
    const onError = vi.fn();
    client.watch('pages.context', vi.fn(), { onError });

    client.destroy();
    await flush();

    expect(onError).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();
  });
});

describe('a destroyed client', () => {
  const destroyedError = {
    code: ErrorCode.NOT_CONNECTED,
    message: expect.stringContaining('This client was destroyed'),
    suggestion: expect.stringContaining('ClientSDK.init()'),
  };

  it('rejects every request, without sending it', async () => {
    const { client, host } = await connected();
    client.destroy();
    const sent = host.posted.length;

    for (const call of [
      () => client.query('application.context'),
      () => client.mutate('pages.reloadCanvas'),
      () => client.getValue(),
      () => client.setValue('value'),
      () => client.getPageHTML(),
      () => client.closeApp(),
      () => client.logout(),
      () => client.openProfile(),
      () => client.navigateToExternalUrl('https://example.com'),
      () => client.connect(),
    ]) {
      const failure = await call().catch((error) => error);
      expect(failure).toBeInstanceOf(CoreError);
      expect(failure).toMatchObject(destroyedError);
    }
    expect(host.posted.length).toBe(sent);
  });

  it('names the action in the error of a request', async () => {
    const { client } = await connected();
    client.destroy();

    await expect(client.query('pages.context')).rejects.toMatchObject({ action: 'pages.context' });
  });

  it('refuses a new listener or watch', async () => {
    const { client } = await connected();
    client.destroy();

    for (const add of [
      () => client.on('host.route', vi.fn()),
      () => client.watch('pages.context', vi.fn()),
    ]) {
      let failure: unknown;
      try {
        add();
      } catch (error) {
        failure = error;
      }
      expect(failure).toMatchObject(destroyedError);
    }
  });
});
