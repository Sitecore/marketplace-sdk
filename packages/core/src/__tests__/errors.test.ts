import { CoreError, ERROR_DOCS_URL, ErrorCode, defaultSuggestion, isCoreError } from '../errors';
import { describe, expect, it } from 'vitest';

describe('CoreError', () => {
  it('creates a timeout error that names the action and the time', () => {
    const error = CoreError.timeout({ action: 'pages.context:query', timeoutMs: 30000 });
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.TIMEOUT);
    expect(error.message).toBe('Request "pages.context" timed out after 30000 ms');
    expect(error.action).toBe('pages.context:query');
    expect(error.details).toEqual({ action: 'pages.context:query', timeoutMs: 30000 });
    expect(error.suggestion).toContain('`origin` in ClientSDK.init()');
    expect(error.docsUrl).toBe(`${ERROR_DOCS_URL}#TIMEOUT`);
  });

  it('creates a timeout error without context', () => {
    const error = CoreError.timeout();
    expect(error.code).toBe(ErrorCode.TIMEOUT);
    expect(error.message).toBe('Request timed out');
    expect(error).not.toHaveProperty('action');
  });

  it('creates a handshake failed error', () => {
    const error = CoreError.handshakeFailed();
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.HANDSHAKE_FAILED);
    expect(error.message).toBe('Failed to establish connection');
  });

  it('creates a handshake failed error for a host that did not answer, or refused', () => {
    expect(CoreError.handshakeFailed({ timeoutMs: 30000 })).toMatchObject({
      code: ErrorCode.HANDSHAKE_FAILED,
      message: 'No host answered the handshake within 30000 ms',
      details: { timeoutMs: 30000 },
      suggestion: expect.stringContaining('inside a Sitecore host'),
    });
    expect(CoreError.handshakeFailed({ reason: 'not installed here' })).toMatchObject({
      code: ErrorCode.HANDSHAKE_FAILED,
      message: 'The host refused the handshake: not installed here',
    });
  });

  it('creates an invalid origin error', () => {
    const origin = 'http://invalid.origin';
    const error = CoreError.invalidOrigin(origin);
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.INVALID_ORIGIN);
    expect(error.message).toBe(`Invalid message origin: ${origin}`);
    expect(error.details).toEqual({ origin });

    const expected = 'https://pages.sitecorecloud.io';
    expect(CoreError.invalidOrigin(origin, expected)).toMatchObject({
      message: `Invalid message origin: ${origin}. Expected ${expected}`,
      details: { origin, expected },
    });
  });

  it('creates a not initialized error', () => {
    const error = CoreError.notInitialized();
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.NOT_INITIALIZED);
    expect(error.message).toBe('SDK not properly initialized');
  });

  it('creates an already initialized error', () => {
    const error = CoreError.alreadyInitialized();
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.ALREADY_INITIALIZED);
    expect(error.message).toBe('SDK is already initialized');
  });

  it('creates a method not found error with the text every core has sent', () => {
    const error = CoreError.methodNotFound('pages.context:query');
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.METHOD_NOT_FOUND);
    expect(error.message).toBe('No handler found for request action "pages.context:query".');
    expect(error.action).toBe('pages.context:query');
  });

  it('creates an execution error', () => {
    const underlyingError = new Error('Underlying error');
    const error = CoreError.executionError(underlyingError);
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.EXECUTION_ERROR);
    expect(error.message).toBe('Method execution failed');
    expect(error.details).toBe(underlyingError);
  });

  it('creates a not supported error with the action and a suggestion', () => {
    const error = CoreError.notSupported('pages.reloadCanvas', 'Check client.supports() first.');
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.NOT_SUPPORTED);
    expect(error.message).toBe('"pages.reloadCanvas" is not supported here.');
    expect(error.action).toBe('pages.reloadCanvas');
    expect(error.suggestion).toBe('Check client.supports() first.');
    expect(error.docsUrl).toBe(`${ERROR_DOCS_URL}#NOT_SUPPORTED`);
  });

  it('creates a token error that keeps the cause on this side', () => {
    const cause = new Error('refresh token expired');
    const error = CoreError.tokenError(cause);
    expect(error.code).toBe(ErrorCode.TOKEN_ERROR);
    expect(error.message).toBe('Failed to get an access token: refresh token expired');
    expect(error.details).toBe(cause);
    expect(CoreError.tokenError().message).toBe('Failed to get an access token');
  });

  it('takes suggestion, action and docsUrl as options', () => {
    const error = new CoreError(ErrorCode.TIMEOUT, 'timed out', { reason: 'slow' }, {
      suggestion: 'Raise the timeout.',
      action: 'pages.context',
      docsUrl: 'https://example.com/errors#TIMEOUT',
    });
    expect(error).toMatchObject({
      code: ErrorCode.TIMEOUT,
      details: { reason: 'slow' },
      suggestion: 'Raise the timeout.',
      action: 'pages.context',
      docsUrl: 'https://example.com/errors#TIMEOUT',
    });
  });

  it.each(Object.values(ErrorCode))('gives %s a message, a suggestion and a docs link', (code) => {
    const error = new CoreError(code);

    expect(error.message.length).toBeGreaterThan(5);
    expect(error.message).not.toBe(code);
    expect(error.suggestion?.length).toBeGreaterThan(20);
    expect(error.suggestion).toBe(defaultSuggestion(code));
    expect(error.docsUrl).toBe(`${ERROR_DOCS_URL}#${code}`);
    // The action is only known to the caller.
    expect(error).not.toHaveProperty('action');
  });

  it('keeps a code this version does not know, without a suggestion or a docs link', () => {
    for (const code of ['FROM_A_NEWER_SDK', 'toString', '__proto__']) {
      const error = new CoreError(code as ErrorCode, 'something new');
      expect(error.code).toBe(code);
      expect(error).not.toHaveProperty('suggestion');
      expect(error).not.toHaveProperty('docsUrl');
      expect(new CoreError(code as ErrorCode).message).toBe(code);
    }
  });

  it('no longer has the codes nothing ever raised', () => {
    // API_ERROR is raised by the API package, for a Sitecore API that answers with an error status.
    expect(Object.keys(ErrorCode).sort()).toEqual([
      'ALREADY_INITIALIZED',
      'API_ERROR',
      'EXECUTION_ERROR',
      'HANDSHAKE_FAILED',
      'IFRAME_ERROR',
      'INITIALIZATION_ERROR',
      'INVALID_ORIGIN',
      'INVALID_REQUEST',
      'INVALID_STATE',
      'METHOD_NOT_FOUND',
      'NOT_CONNECTED',
      'NOT_INITIALIZED',
      'NOT_SUPPORTED',
      'TIMEOUT',
      'TOKEN_ERROR',
      'UNKNOWN_ERROR',
    ]);
  });
});

describe('isCoreError', () => {
  it('recognises a CoreError, and a subclass of it', () => {
    class APIError extends CoreError {}
    expect(isCoreError(new CoreError(ErrorCode.TIMEOUT))).toBe(true);
    expect(isCoreError(new APIError(ErrorCode.EXECUTION_ERROR))).toBe(true);
  });

  it('recognises a CoreError of another copy of core, which instanceof does not', () => {
    // What a second bundled copy of core creates: its own class, the same registered brand.
    class OtherCopy extends Error {
      code = ErrorCode.TIMEOUT;
    }
    Object.defineProperty(OtherCopy.prototype, Symbol.for('sitecore.mkp.error'), { value: 'CoreError' });
    const error = new OtherCopy('timed out');

    expect(error).not.toBeInstanceOf(CoreError);
    expect(isCoreError(error)).toBe(true);
  });

  it('rejects everything else', () => {
    const lookalike = Object.assign(new Error('timed out'), { name: 'CoreError', code: ErrorCode.TIMEOUT });
    for (const value of [new Error('plain'), lookalike, { code: 'TIMEOUT' }, 'TIMEOUT', null, undefined]) {
      expect(isCoreError(value)).toBe(false);
    }
  });

  it('keeps the brand out of what an error shows', () => {
    const error = new CoreError(ErrorCode.TIMEOUT);
    expect(Object.getOwnPropertySymbols(error)).toEqual([]);
    expect(JSON.stringify(error)).not.toContain('sitecore.mkp.error');
  });
});
