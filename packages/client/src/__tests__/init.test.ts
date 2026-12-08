import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';
import { resolveOrigin, sameOptions } from '../options';
import { flush, resetInit } from './test-client';

const PAGES = 'https://pages.sitecorecloud.io';
const PAGES_STAGING = 'https://pages-staging.sitecore-staging.cloud';
const NAVBAR = { appLogo: 'logo.svg', appName: 'App', menu: [], helpLinks: [] };

/** The test page's address. vitest's jsdom serves it from localhost; a deployed app is elsewhere. */
function appRunsAt(url: string): void {
  (globalThis as unknown as { jsdom: { reconfigure(options: { url: string }): void } }).jsdom.reconfigure({ url });
}

/**
 * The window of a host: it records what the client posts, and `answer()` sends the handshake
 * response to the client's last init, from a page of the given origin.
 */
function hostWindow() {
  const posted: Array<{ message: Record<string, unknown>; targetOrigin: string }> = [];
  const target = {
    postMessage: (message: Record<string, unknown>, targetOrigin: string) => {
      posted.push({ message: structuredClone(message), targetOrigin });
    },
  } as unknown as Window;
  const dispatch = (origin: string, data: Record<string, unknown>) =>
    window.dispatchEvent(
      new MessageEvent('message', {
        origin,
        data: { source: 'sitecore-marketplace-sdk', timestamp: Date.now(), ...data },
      }),
    );
  return {
    target,
    posted,
    inits: () => posted.filter(({ message }) => message.type === 'handshake'),
    requests: () => posted.filter(({ message }) => message.type === 'request'),
    answer(origin: string) {
      const init = posted.filter(({ message }) => message.type === 'handshake').at(-1)!.message;
      dispatch(origin, {
        id: init.id,
        type: 'handshake',
        event: 'handshake:response',
        handshakeType: 'response',
        sdkType: 'host',
        success: true,
        version: '1',
      });
    },
    /** Answers the client's last request with nothing. */
    respond(origin: string) {
      const request = posted.filter(({ message }) => message.type === 'request').at(-1)!.message;
      dispatch(origin, { id: request.id, type: 'response', success: true });
    },
    emit(origin: string, event: string, payload: unknown) {
      dispatch(origin, { id: `event-${posted.length}`, type: 'event', event, payload });
    },
  };
}

/** Whether `ClientSDK.init(options)` connects to a host that answers from `origin`. */
async function connectsTo(origin: string, options: Parameters<typeof ClientSDK.init>[0] = {}) {
  const host = hostWindow();
  const result = ClientSDK.init({ target: host.target, timeout: 200, ...options }).then(
    () => true,
    () => false,
  );
  await flush();
  host.answer(origin);
  const connected = await result;
  resetInit();
  return connected;
}

beforeEach(() => {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
  appRunsAt('https://app.example.com/');
});

afterEach(() => {
  resetInit();
  vi.restoreAllMocks();
  appRunsAt('http://localhost:3000/');
});

describe('the origin option', () => {
  it('is "sitecore" when left out: the production Sitecore domains, without staging', () => {
    const production = { allowedOrigins: ['sitecorecloud.io', 'sitecorecloud.app'] };
    expect(resolveOrigin(undefined, undefined)).toEqual(production);
    expect(resolveOrigin('sitecore', false)).toEqual(production);
  });

  it('adds the staging domain to "sitecore" when debug is on', () => {
    expect(resolveOrigin(undefined, true)).toEqual({
      allowedOrigins: ['sitecorecloud.io', 'sitecorecloud.app', 'sitecore-staging.cloud'],
    });
  });

  it.each(['http://localhost:5000/', 'https://localhost:5000/', 'http://127.0.0.1:3000/', 'http://my-app.localhost/'])(
    'adds the staging domain to "sitecore" when the app itself runs at %s',
    (url) => {
      appRunsAt(url);
      expect(resolveOrigin(undefined, false).allowedOrigins).toContain('sitecore-staging.cloud');
    },
  );

  it('does not add the staging domain for an app on a name that only looks local', () => {
    appRunsAt('https://localhost.example.com/');
    expect(resolveOrigin(undefined, false).allowedOrigins).not.toContain('sitecore-staging.cloud');
  });

  it('takes a URL as the one origin of the host', () => {
    expect(resolveOrigin(PAGES, false)).toEqual({ targetOrigin: PAGES });
    // A path or a trailing slash does not matter.
    expect(resolveOrigin(`${PAGES}/editor?x=1`, true)).toEqual({ targetOrigin: PAGES });
    expect(resolveOrigin([PAGES], false)).toEqual({ targetOrigin: PAGES });
  });

  it('takes an array of URLs as the origins the host may have', () => {
    expect(resolveOrigin([PAGES, 'https://portal.sitecorecloud.io/'], false)).toEqual({
      allowedOrigins: [PAGES, 'https://portal.sitecorecloud.io'],
    });
    // The Sitecore domains can be one of the entries.
    expect(resolveOrigin(['sitecore', PAGES_STAGING], false)).toEqual({
      allowedOrigins: ['sitecorecloud.io', 'sitecorecloud.app', PAGES_STAGING],
    });
  });

  it('takes "self" as the app’s own origin', () => {
    expect(resolveOrigin('self', false)).toEqual({ targetOrigin: 'https://app.example.com' });
  });

  it.each([['not a url'], ['pages.sitecorecloud.io'], [''], [['https://pages.sitecorecloud.io', 'nope']], [[]]])(
    'rejects %j with INVALID_ORIGIN',
    (origin) => {
      let failure: unknown;
      try {
        resolveOrigin(origin, false);
      } catch (error) {
        failure = error;
      }
      expect(failure).toBeInstanceOf(CoreError);
      expect(failure).toMatchObject({ code: ErrorCode.INVALID_ORIGIN, suggestion: expect.stringContaining("'sitecore'") });
    },
  );
});

describe('ClientSDK.init() without an origin', () => {
  it.each([PAGES, 'https://portal.sitecorecloud.io', 'https://xmc-tenant.sitecorecloud.app'])(
    'connects to a production Sitecore host: %s',
    async (origin) => {
      expect(await connectsTo(origin)).toBe(true);
    },
  );

  it('does not connect to a staging host from a deployed app', async () => {
    expect(await connectsTo(PAGES_STAGING)).toBe(false);
    expect(await connectsTo(PAGES_STAGING, { origin: 'sitecore' })).toBe(false);
    expect(await connectsTo(PAGES_STAGING, { debug: false })).toBe(false);
  });

  it('connects to a staging host when debug is on', async () => {
    expect(await connectsTo(PAGES_STAGING, { debug: true })).toBe(true);
  });

  it('connects to a staging host when the app runs on localhost', async () => {
    appRunsAt('https://localhost:5000/');
    expect(await connectsTo(PAGES_STAGING)).toBe(true);
  });

  it('never connects to a page outside the Sitecore domains', async () => {
    expect(await connectsTo('https://attacker.example.com')).toBe(false);
    expect(await connectsTo('https://sitecorecloud.io.attacker.example.com', { debug: true })).toBe(false);
  });
});

describe('ClientSDK.init() with an origin', () => {
  it('connects to the host of that URL only', async () => {
    expect(await connectsTo(PAGES_STAGING, { origin: PAGES_STAGING })).toBe(true);
    expect(await connectsTo(PAGES, { origin: PAGES_STAGING })).toBe(false);
    // Stricter than the default: another Sitecore host is not accepted.
    expect(await connectsTo('https://portal.sitecorecloud.io', { origin: PAGES })).toBe(false);
  });

  it('posts its first message to that origin, not to any', async () => {
    const host = hostWindow();
    const connecting = ClientSDK.init({ target: host.target, origin: `${PAGES}/` });
    await flush();

    expect(host.inits()[0].targetOrigin).toBe(PAGES);
    host.answer(PAGES);
    await connecting;
  });

  it('connects to any host of an array', async () => {
    const origin = [PAGES, 'https://host.example.com'];
    expect(await connectsTo('https://host.example.com', { origin })).toBe(true);
    expect(await connectsTo(PAGES, { origin })).toBe(true);
    expect(await connectsTo('https://portal.sitecorecloud.io', { origin })).toBe(false);
  });

  it('rejects at once with INVALID_ORIGIN for an origin that is not a URL', async () => {
    const host = hostWindow();
    await expect(ClientSDK.init({ target: host.target, origin: 'pages' })).rejects.toMatchObject({
      code: ErrorCode.INVALID_ORIGIN,
    });
    await expect(ClientSDK.init({ target: host.target, origin: 'http://pages.sitecorecloud.io' })).rejects.toMatchObject({
      code: ErrorCode.INVALID_ORIGIN,
    });
    expect(host.posted).toEqual([]);
    expect(() => ClientSDK.create({ origin: 'pages' })).toThrow(CoreError);
  });
});

describe('ClientSDK.init() defaults', () => {
  it('talks to window.parent when no target is given', async () => {
    const postMessage = vi.spyOn(window.parent, 'postMessage').mockImplementation(() => {});
    const connecting = ClientSDK.init({ timeout: 100 }).catch(() => {});
    await flush();

    expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'handshake' }), '*');
    resetInit();
    await connecting;
  });
});

describe('a second ClientSDK.init()', () => {
  it('with the same options resolves with the same client, over one handshake', async () => {
    const host = hostWindow();
    const options = () => ({ target: host.target, origin: PAGES, navbarItems: { ...NAVBAR, menu: [] } });
    const first = ClientSDK.init(options());
    // React StrictMode: the second mount calls init() before the first one has connected.
    const second = ClientSDK.init(options());
    expect(second).toBe(first);

    await flush();
    host.answer(PAGES);
    await flush();
    host.respond(PAGES);
    const client = await first;
    expect(await second).toBe(client);
    expect(await ClientSDK.init(options())).toBe(client);

    expect(host.inits()).toHaveLength(1);
    expect(host.requests().map(({ message }) => message.action)).toEqual(['host.setNavbarItems']);
  });

  it('with other options rejects with ALREADY_INITIALIZED and says what to do', async () => {
    const host = hostWindow();
    const first = ClientSDK.init({ target: host.target, origin: PAGES });

    await expect(ClientSDK.init({ target: host.target, origin: PAGES, debug: true })).rejects.toMatchObject({
      code: ErrorCode.ALREADY_INITIALIZED,
      suggestion: expect.stringMatching(/destroy\(\).*ClientSDK\.create\(\)/),
    });
    await expect(ClientSDK.init({ target: host.target })).rejects.toMatchObject({
      code: ErrorCode.ALREADY_INITIALIZED,
    });

    // The first client is not disturbed.
    await flush();
    host.answer(PAGES);
    await expect(first).resolves.toBeInstanceOf(ClientSDK);
    expect(host.inits()).toHaveLength(1);
  });

  it('starts again after the first one failed to connect', async () => {
    const host = hostWindow();
    const options = { target: host.target, origin: PAGES, timeout: 50 };
    await expect(ClientSDK.init(options)).rejects.toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });

    const second = ClientSDK.init(options);
    await flush();
    host.answer(PAGES);
    await expect(second).resolves.toBeInstanceOf(ClientSDK);
  });

  it('creates a new client after the first one was destroyed', async () => {
    const host = hostWindow();
    const options = { target: host.target, origin: PAGES };
    const connecting = ClientSDK.init(options);
    await flush();
    host.answer(PAGES);
    const first = await connecting;

    first.destroy();
    first['coreSdk'].destroy();
    const again = ClientSDK.init(options);
    await flush();
    host.answer(PAGES);

    expect(await again).not.toBe(first);
  });

  it('compares the options by what they ask for', () => {
    const target = hostWindow().target;
    const logger = { debug() {}, info() {}, warn() {}, error() {} };
    const module = { namespace: 'm', invokeOperation: () => undefined };
    const options = { target, origin: PAGES, timeout: 1000, logger, modules: [module], navbarItems: NAVBAR };

    expect(sameOptions(options, { ...options, modules: [module], navbarItems: { ...NAVBAR } })).toBe(true);
    expect(sameOptions({}, { origin: 'sitecore', target: window.parent, debug: false })).toBe(true);
    expect(sameOptions({ origin: PAGES }, { origin: [PAGES] })).toBe(true);

    expect(sameOptions(options, { ...options, origin: 'sitecore' })).toBe(false);
    expect(sameOptions(options, { ...options, target: hostWindow().target })).toBe(false);
    expect(sameOptions(options, { ...options, timeout: 2000 })).toBe(false);
    expect(sameOptions(options, { ...options, debug: true })).toBe(false);
    expect(sameOptions(options, { ...options, logger: { ...logger } })).toBe(false);
    expect(sameOptions(options, { ...options, modules: [] })).toBe(false);
    expect(sameOptions(options, { ...options, navbarItems: { ...NAVBAR, appName: 'Other' } })).toBe(false);
  });
});

describe('ClientSDK.create() and connect()', () => {
  it('creates a client that sends nothing until connect()', async () => {
    const host = hostWindow();
    const client = ClientSDK.create({ target: host.target, origin: PAGES });
    await flush();
    expect(host.posted).toEqual([]);

    const connecting = client.connect();
    expect(client.connect()).toBe(connecting);
    await flush();
    host.answer(PAGES);
    await connecting;

    expect(host.inits()).toHaveLength(1);
  });

  it('keeps the listeners that were added before the handshake', async () => {
    const host = hostWindow();
    const client = ClientSDK.create({ target: host.target, origin: PAGES });
    const onFields = vi.fn();
    client.on('pages.content.fieldsUpdated', onFields);

    const connecting = client.connect();
    await flush();
    host.answer(PAGES);
    await connecting;
    const fields = { itemId: 'item-1', language: 'en', itemVersion: 1, fields: [] };
    host.emit(PAGES, 'pages.content.fieldsUpdated', fields);

    expect(onFields).toHaveBeenCalledExactlyOnceWith(fields);
  });

  it('takes nothing from the host before the handshake is answered, in either origin mode', async () => {
    for (const origin of [PAGES, undefined]) {
      const host = hostWindow();
      const client = ClientSDK.create({ target: host.target, origin });
      const onContext = vi.fn();
      client.on('pages.context', onContext);

      host.emit(PAGES, 'pages.context', { pageInfo: { id: 'page-1' } });

      expect(onContext).not.toHaveBeenCalled();
      client['coreSdk'].destroy();
    }
  });

  it('lets the watches ask before the top-bar items are sent', async () => {
    const host = hostWindow();
    const client = ClientSDK.create({ target: host.target, origin: PAGES, navbarItems: NAVBAR });
    client.watch('pages.context', vi.fn());

    const connecting = client.connect();
    await flush();
    host.answer(PAGES);
    await flush();

    expect(host.requests().map(({ message }) => message.action)).toEqual([
      'pages.context:query',
      'host.setNavbarItems',
    ]);
    host.respond(PAGES);
    await connecting;
  });

  it('is independent of init(): two clients can live in one page', async () => {
    const first = hostWindow();
    const second = hostWindow();
    const connecting = ClientSDK.init({ target: first.target, origin: PAGES });
    const other = ClientSDK.create({ target: second.target, origin: 'https://portal.sitecorecloud.io' });
    const otherConnecting = other.connect();
    await flush();
    first.answer(PAGES);
    second.answer('https://portal.sitecorecloud.io');

    expect(await connecting).not.toBe(other);
    await expect(otherConnecting).resolves.toBeUndefined();
    other['coreSdk'].destroy();
  });

  it('a client that could not connect stops listening and rejects every connect()', async () => {
    const host = hostWindow();
    const client = ClientSDK.create({ target: host.target, origin: PAGES, timeout: 50 });
    const connecting = client.connect();

    await expect(connecting).rejects.toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });
    await expect(client.connect()).rejects.toMatchObject({ code: ErrorCode.HANDSHAKE_FAILED });
    // A late answer finds nobody.
    host.answer(PAGES);
    await flush();
    await expect(client.query('application.context')).rejects.toBeInstanceOf(CoreError);
  });
});
