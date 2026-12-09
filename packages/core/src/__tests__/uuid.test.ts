import { afterEach, describe, expect, test, vi } from 'vitest';
import { createUuid } from '../uuid';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('createUuid', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  test('uses crypto.randomUUID when it exists', () => {
    const randomUUID = vi.fn(() => '11111111-2222-4333-8444-555555555555');
    const getRandomValues = vi.fn();
    const cryptoStub = { randomUUID, getRandomValues };
    vi.stubGlobal('crypto', cryptoStub);

    expect(createUuid()).toBe('11111111-2222-4333-8444-555555555555');
    expect(randomUUID).toHaveBeenCalledTimes(1);
    // Browsers throw "Illegal invocation" when the method is called without its Crypto object.
    expect(randomUUID.mock.contexts[0]).toBe(cryptoStub);
    expect(getRandomValues).not.toHaveBeenCalled();
  });

  test('falls back to crypto.getRandomValues outside a secure context', () => {
    // A page served over plain HTTP has crypto.getRandomValues but no crypto.randomUUID.
    const getRandomValues = vi.fn((bytes: Uint8Array) => bytes.fill(0xff));
    const cryptoStub = { getRandomValues };
    vi.stubGlobal('crypto', cryptoStub);

    // Every random bit set, so only the version and variant bits differ from ff.
    expect(createUuid()).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff');
    expect(getRandomValues).toHaveBeenCalledTimes(1);
    expect(getRandomValues.mock.contexts[0]).toBe(cryptoStub);
  });

  test('falls back to Math.random when there is no Web Crypto', () => {
    vi.stubGlobal('crypto', undefined);
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);

    expect(createUuid()).toBe('00000000-0000-4000-8000-000000000000');
    expect(random).toHaveBeenCalledTimes(16);
  });

  test('returns a different version 4 UUID on each call', () => {
    const ids = new Set(Array.from({ length: 100 }, () => createUuid()));

    expect(ids.size).toBe(100);
    for (const id of ids) {
      expect(id).toMatch(UUID_V4);
    }
  });

  test('the fallbacks produce version 4 UUIDs from real random bytes', () => {
    const realCrypto = globalThis.crypto;
    vi.stubGlobal('crypto', {
      getRandomValues: (bytes: Uint8Array) => realCrypto.getRandomValues(bytes),
    });
    expect(createUuid()).toMatch(UUID_V4);

    vi.stubGlobal('crypto', undefined);
    expect(createUuid()).toMatch(UUID_V4);
  });
});
