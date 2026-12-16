/**
 * The domains of the Sitecore products that show Marketplace apps, in production. A client that
 * is given no origin for its host accepts a host on one of them, or on a subdomain.
 */
export const SITECORE_ORIGINS: readonly string[] = ['sitecorecloud.io', 'sitecorecloud.app'];

/**
 * The domain of Sitecore's staging environments. Not accepted by default: a client adds it for
 * development.
 */
export const SITECORE_STAGING_ORIGINS: readonly string[] = ['sitecore-staging.cloud'];

/**
 * Whether an origin is in a list of allowed origins. An entry with a scheme is one exact origin
 * (`https://pages.sitecorecloud.io`). An entry without one is a domain (`sitecorecloud.io`): it
 * allows that domain and every subdomain of it, and nothing that merely ends in the same letters.
 */
export function isAllowedOrigin(origin: string, allowed: readonly string[]): boolean {
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  return allowed.some((entry) => {
    if (!entry.includes('://')) return url.hostname === entry || url.hostname.endsWith('.' + entry);
    try {
      return new URL(entry).origin === url.origin;
    } catch {
      return false;
    }
  });
}

/** Host names that only ever name the machine the browser runs on. */
const isLoopback = (hostname: string) =>
  hostname === 'localhost' ||
  hostname.endsWith('.localhost') ||
  hostname === '127.0.0.1' ||
  hostname === '[::1]';

/**
 * Whether messages may be exchanged with a page of this origin: `https:` only. Plain `http:` is
 * accepted for a page on this machine (`http://localhost`), which is how apps and hosts run
 * during development and can't be reached from anywhere else.
 */
export function isSecureOrigin(origin: string): boolean {
  try {
    const { protocol, hostname } = new URL(origin);
    return protocol === 'https:' || (protocol === 'http:' && isLoopback(hostname));
  } catch {
    return false;
  }
}
