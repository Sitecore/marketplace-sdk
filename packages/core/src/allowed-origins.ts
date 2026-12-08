export const AllowedOrigins = [
    'sitecore-staging.cloud',
    'sitecorecloud.app',
    'sitecorecloud.io'
  ];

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
