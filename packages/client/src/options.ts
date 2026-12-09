import {
  CoreError,
  ErrorCode,
  SITECORE_ORIGINS,
  SITECORE_STAGING_ORIGINS,
} from '@sitecore-marketplace-sdk/core';
import type { ClientSDKInitConfig } from './types';

/** Host names that only ever name the machine the browser runs on. */
const isLoopback = (hostname: string) =>
  hostname === 'localhost' ||
  hostname.endsWith('.localhost') ||
  hostname === '127.0.0.1' ||
  hostname === '[::1]';

/**
 * What `'sitecore'` allows: the production Sitecore domains. The staging domain is added during
 * development only, which is when `debug` is on or the app itself is served from this machine. A
 * deployed app does not trust a staging page as its host.
 */
function sitecoreOrigins(debug: boolean | undefined): string[] {
  const developing = debug === true || isLoopback(window.location.hostname);
  return [...SITECORE_ORIGINS, ...(developing ? SITECORE_STAGING_ORIGINS : [])];
}

/** One entry of `origin` as the origins it allows: domains for `'sitecore'`, one origin otherwise. */
function originsOf(entry: string, debug: boolean | undefined): string[] {
  if (entry === 'sitecore') return sitecoreOrigins(debug);
  if (entry === 'self') return [window.location.origin];
  try {
    const { origin } = new URL(entry);
    if (origin !== 'null') return [origin];
  } catch {
    // Not a URL: reported below.
  }
  throw new CoreError(
    ErrorCode.INVALID_ORIGIN,
    `"${entry}" can't be the origin of the host: it is not a URL`,
    { origin: entry },
    {
      suggestion:
        "Pass the URL of the host, such as 'https://pages.sitecorecloud.io', an array of URLs, 'sitecore' or 'self', or leave `origin` out.",
    },
  );
}

/**
 * Turns the `origin` option into what core takes: one origin the host must have, or a list of
 * origins it may have. With a list, the origin of the host that answers the handshake becomes the
 * one the client talks to.
 */
export function resolveOrigin(
  origin: ClientSDKInitConfig['origin'],
  debug: boolean | undefined,
): { targetOrigin?: string; allowedOrigins?: string[] } {
  const entries = typeof origin === 'string' ? [origin] : [...(origin ?? ['sitecore'])];
  if (entries.length === 0) {
    throw new CoreError(ErrorCode.INVALID_ORIGIN, '`origin` is an empty list: no host could connect', undefined, {
      suggestion: "Pass the URL of the host, an array of URLs, 'sitecore' or 'self', or leave `origin` out.",
    });
  }
  const allowed = [...new Set(entries.flatMap((entry) => originsOf(entry, debug)))];
  // A single exact origin: the client posts to that origin only, from its first message on.
  return allowed.length === 1 && allowed[0].includes('://')
    ? { targetOrigin: allowed[0] }
    : { allowedOrigins: allowed };
}

/** `origin` in one spelling: a missing one is `'sitecore'`, and a single entry is a list of one. */
const originList = (origin: ClientSDKInitConfig['origin']) =>
  typeof origin === 'string' ? [origin] : [...(origin ?? ['sitecore'])];

const sameList = (a: readonly unknown[] = [], b: readonly unknown[] = []) =>
  a.length === b.length && a.every((entry, index) => entry === b[index]);

/**
 * Whether two sets of options ask for the same client. Options that are objects of the app
 * (`target`, `logger`, each module) are the same when they are the same object; `navbarItems` is
 * compared by content, because apps write it inline.
 */
export function sameOptions(a: ClientSDKInitConfig, b: ClientSDKInitConfig): boolean {
  return (
    sameList(originList(a.origin), originList(b.origin)) &&
    (a.target ?? window.parent) === (b.target ?? window.parent) &&
    a.timeout === b.timeout &&
    (a.debug ?? false) === (b.debug ?? false) &&
    a.logger === b.logger &&
    sameList(a.modules, b.modules) &&
    JSON.stringify(a.navbarItems) === JSON.stringify(b.navbarItems)
  );
}
