import { afterEach, describe, expect, test, vi, Mock } from 'vitest';
import { PostMessageBridge } from '../post-message';
import { SITECORE_ORIGINS, SITECORE_STAGING_ORIGINS, isAllowedOrigin } from '../allowed-origins';
import * as publicApi from '../index';
import type { CoreSDKConfig } from '../types';
import { source } from './shared';

const selfOrigin = 'https://app.example.com';
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('isAllowedOrigin', () => {
  test('a domain entry allows the domain and its subdomains, over https or http', () => {
    const allowed = ['sitecorecloud.io'];
    expect(isAllowedOrigin('https://sitecorecloud.io', allowed)).toBe(true);
    expect(isAllowedOrigin('https://pages.sitecorecloud.io', allowed)).toBe(true);
    expect(isAllowedOrigin('https://a.b.sitecorecloud.io:8443', allowed)).toBe(true);
  });

  test('a domain entry does not allow a name that only ends or starts the same', () => {
    const allowed = ['sitecorecloud.io'];
    expect(isAllowedOrigin('https://evil-sitecorecloud.io', allowed)).toBe(false);
    expect(isAllowedOrigin('https://sitecorecloud.io.attacker.com', allowed)).toBe(false);
    expect(isAllowedOrigin('https://sitecorecloud.app', allowed)).toBe(false);
  });

  test('an entry with a scheme allows exactly that origin', () => {
    const allowed = ['https://pages.sitecorecloud.io', 'http://localhost:3000/some/path'];
    expect(isAllowedOrigin('https://pages.sitecorecloud.io', allowed)).toBe(true);
    expect(isAllowedOrigin('http://localhost:3000', allowed)).toBe(true);
    // Not a subdomain, another port or another scheme of it.
    expect(isAllowedOrigin('https://x.pages.sitecorecloud.io', allowed)).toBe(false);
    expect(isAllowedOrigin('https://pages.sitecorecloud.io:8443', allowed)).toBe(false);
    expect(isAllowedOrigin('http://pages.sitecorecloud.io', allowed)).toBe(false);
    expect(isAllowedOrigin('https://portal.sitecorecloud.io', allowed)).toBe(false);
  });

  test('nothing is allowed by an empty list, and an origin that is not a URL is never allowed', () => {
    expect(isAllowedOrigin('https://pages.sitecorecloud.io', [])).toBe(false);
    expect(isAllowedOrigin('null', ['sitecorecloud.io'])).toBe(false);
    expect(isAllowedOrigin('', ['sitecorecloud.io'])).toBe(false);
    expect(isAllowedOrigin('https://pages.sitecorecloud.io', ['not a url://'])).toBe(false);
  });

  test('the Sitecore lists are exported, and staging is a list of its own', () => {
    expect(publicApi.SITECORE_ORIGINS).toEqual(['sitecorecloud.io', 'sitecorecloud.app']);
    expect(publicApi.SITECORE_STAGING_ORIGINS).toEqual(['sitecore-staging.cloud']);
    expect(SITECORE_ORIGINS).not.toContain(SITECORE_STAGING_ORIGINS[0]);
  });
});

describe('a client that was given no origin for its host', () => {
  let bridge: PostMessageBridge | undefined;
  let target: Window;

  function client(config: Partial<CoreSDKConfig> = {}): PostMessageBridge {
    target = { postMessage: vi.fn() } as unknown as Window;
    bridge = new PostMessageBridge({ target, selfOrigin, ...config });
    bridge.initialize({ type: 'client', selfOrigin, version: '1' });
    return bridge;
  }

  /** The host's answer to the init the client sent, from a page of `origin`. */
  function answerFrom(origin: string): void {
    const init = (target.postMessage as Mock).mock.calls[0][0];
    window.dispatchEvent(
      new MessageEvent('message', {
        origin,
        data: {
          source,
          id: init.id,
          type: 'handshake',
          event: 'handshake:response',
          handshakeType: 'response',
          sdkType: 'host',
          success: true,
          version: '1',
          timestamp: Date.now(),
        },
      }),
    );
  }

  /** Whether a client with this config connects to a host on `origin`. */
  async function connects(origin: string, config: Partial<CoreSDKConfig> = {}): Promise<boolean> {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const b = client({ timeout: 200, ...config });
    const connected = b.connect().then(
      () => true,
      () => false,
    );
    await tick();
    answerFrom(origin);
    await tick();
    const result = b.isConnected();
    b.destroy();
    await connected;
    return result;
  }

  afterEach(() => {
    bridge?.destroy();
    bridge = undefined;
    vi.restoreAllMocks();
  });

  test.each(['https://pages.sitecorecloud.io', 'https://portal.sitecorecloud.io', 'https://x.sitecorecloud.app'])(
    'connects to a host on a production Sitecore domain: %s',
    async (origin) => {
      expect(await connects(origin)).toBe(true);
    },
  );

  test.each([
    'https://pages-staging.sitecore-staging.cloud',
    'https://sitecore-staging.cloud',
    'https://pages.sitecorecloud.io.attacker.com',
    'https://attacker.com',
  ])('does not connect to %s', async (origin) => {
    expect(await connects(origin)).toBe(false);
  });

  test('connects to a staging host when its list of allowed origins has the staging domain', async () => {
    const allowedOrigins = [...SITECORE_ORIGINS, ...SITECORE_STAGING_ORIGINS];
    expect(await connects('https://pages-staging.sitecore-staging.cloud', { allowedOrigins })).toBe(true);
    expect(await connects('https://pages.sitecorecloud.io', { allowedOrigins })).toBe(true);
    expect(await connects('https://attacker.com', { allowedOrigins })).toBe(false);
  });

  test('with a list of exact origins, connects to those only', async () => {
    const allowedOrigins = ['https://pages.sitecorecloud.io', 'https://host.example.com'];
    expect(await connects('https://host.example.com', { allowedOrigins })).toBe(true);
    expect(await connects('https://pages.sitecorecloud.io', { allowedOrigins })).toBe(true);
    // A Sitecore domain is not trusted by itself once the client was given a list.
    expect(await connects('https://portal.sitecorecloud.io', { allowedOrigins })).toBe(false);
  });

  test('talks only to the origin of the host that answered, from then on', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const b = client({ allowedOrigins: ['https://pages.sitecorecloud.io', 'https://portal.sitecorecloud.io'] });
    const connected = b.connect();
    await tick();
    // The init goes out before the host is known, so it is sent to any origin.
    expect((target.postMessage as Mock).mock.calls[0][1]).toBe('*');
    answerFrom('https://pages.sitecorecloud.io');
    await connected;

    const onEvent = vi.fn();
    b.on('pages.context', onEvent);
    const event = { source, id: 'e1', type: 'event', event: 'pages.context', payload: {}, timestamp: 1 };
    window.dispatchEvent(new MessageEvent('message', { origin: 'https://portal.sitecorecloud.io', data: event }));
    expect(onEvent).not.toHaveBeenCalled();
    window.dispatchEvent(new MessageEvent('message', { origin: 'https://pages.sitecorecloud.io', data: event }));
    expect(onEvent).toHaveBeenCalledTimes(1);

    // Requests are posted to that origin, not to any.
    void b.request('application.context').catch(() => {});
    expect((target.postMessage as Mock).mock.lastCall![1]).toBe('https://pages.sitecorecloud.io');
  });
});
