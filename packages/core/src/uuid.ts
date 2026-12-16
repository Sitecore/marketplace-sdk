/**
 * Creates a version 4 UUID for message IDs.
 *
 * `crypto.randomUUID()` only exists in secure contexts (HTTPS and localhost), so an app served
 * over plain HTTP falls back to `crypto.getRandomValues()`. `Math.random()` is the last resort
 * for runtimes with no Web Crypto at all. The IDs match requests to responses; they are not secrets.
 */
export function createUuid(): string {
  const cryptoRef = globalThis.crypto;
  if (cryptoRef && typeof cryptoRef.randomUUID === 'function') {
    return cryptoRef.randomUUID();
  }

  const bytes = new Uint8Array(16);
  if (cryptoRef && typeof cryptoRef.getRandomValues === 'function') {
    cryptoRef.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }

  // Version 4 in the high bits of byte 6, the RFC 4122 variant in the high bits of byte 8.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
