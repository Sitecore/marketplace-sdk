import { CoreError, ErrorCode } from '../errors';
import { describe, expect, it } from 'vitest';

describe('CoreError', () => {
  it('creates a timeout error', () => {
    const error = CoreError.timeout();
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.TIMEOUT);
    expect(error.message).toBe('Request timed out');
  });

  it('creates a handshake failed error', () => {
    const error = CoreError.handshakeFailed();
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.HANDSHAKE_FAILED);
    expect(error.message).toBe('Failed to establish connection');
  });

  it('creates an invalid origin error', () => {
    const origin = 'http://invalid.origin';
    const error = CoreError.invalidOrigin(origin);
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.INVALID_ORIGIN);
    expect(error.message).toBe(`Invalid message origin: ${origin}`);
    expect(error.details).toEqual({ origin });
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

  it('creates a method not found error', () => {
    const method = 'getUserInfo';
    const error = CoreError.methodNotFound(method);
    expect(error).toBeInstanceOf(CoreError);
    expect(error.code).toBe(ErrorCode.METHOD_NOT_FOUND);
    expect(error.message).toBe(`Method not found: ${method}`);
    expect(error.details).toEqual({ method });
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
    expect(error).not.toHaveProperty('docsUrl');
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

  it('adds no context properties when none are given, as before', () => {
    const error = new CoreError(ErrorCode.TIMEOUT, 'timed out');
    expect(Object.keys(error)).toEqual(['code', 'details', 'name']);
  });
});
