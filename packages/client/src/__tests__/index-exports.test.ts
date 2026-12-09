import { describe, expect, it } from 'vitest';
import * as publicApi from '../index';

describe('the client package', () => {
  it('exports exactly these values', () => {
    expect(Object.keys(publicApi).sort()).toEqual([
      'AllowedExtensionPoints',
      'ClientSDK',
      'CoreError',
      'ErrorCode',
      'UrlStateErrorReason',
      'isCoreError',
    ]);
  });

  it('exports the extension points, so an app can name one without importing core', () => {
    expect(publicApi.AllowedExtensionPoints.xmcPagesContextPanel).toBe('xmc:pages:contextpanel');
  });

  it('gives the client these methods, and none of the ones 1.0 removed', () => {
    const methods = Object.getOwnPropertyNames(publicApi.ClientSDK.prototype);
    for (const method of ['query', 'mutate', 'on', 'watch', 'connect', 'destroy', 'setRoute', 'fetch', 'supports']) {
      expect(methods).toContain(method);
    }
    for (const removed of ['subscribe', 'emitRouteEvent', 'initialize', '_fetch']) {
      expect(methods).not.toContain(removed);
    }
    expect(Object.getOwnPropertyNames(publicApi.ClientSDK)).toEqual(expect.arrayContaining(['init', 'create']));
  });
});
