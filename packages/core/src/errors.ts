/**
 * Enumeration of all possible error codes that can be thrown by the SDK.
 * These codes help identify the type and source of errors for better error handling.
 *
 * A code that reaches an app from a newer or older SDK on the other side may not be in this
 * list: compare codes as strings and keep a default branch.
 */
export enum ErrorCode {
  // Communication Errors
  /** The other side did not answer a request in time. */
  TIMEOUT = 'TIMEOUT',
  /** No host answered the handshake, or the host refused it. */
  HANDSHAKE_FAILED = 'HANDSHAKE_FAILED',
  /** A message came from an origin other than the expected one. */
  INVALID_ORIGIN = 'INVALID_ORIGIN',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',

  // Request/Response Errors
  INVALID_REQUEST = 'INVALID_REQUEST',
  /** The other side has no handler for the action. */
  METHOD_NOT_FOUND = 'METHOD_NOT_FOUND',
  /** The other side knows the action but can't perform it, for example a host without the method it needs. */
  NOT_SUPPORTED = 'NOT_SUPPORTED',
  /** The other side failed while it handled the request. */
  EXECUTION_ERROR = 'EXECUTION_ERROR',

  // State Errors
  INVALID_STATE = 'INVALID_STATE',

  // Runtime Errors
  NOT_INITIALIZED = 'NOT_INITIALIZED',
  ALREADY_INITIALIZED = 'ALREADY_INITIALIZED',
  NOT_CONNECTED = 'NOT_CONNECTED',
  INITIALIZATION_ERROR = 'INITIALIZATION_ERROR',

  // Host Specific
  /** An access token could not be fetched. */
  TOKEN_ERROR = 'TOKEN_ERROR',
  /** The host could not load the app's iframe. */
  IFRAME_ERROR = 'IFRAME_ERROR',

  // Sitecore APIs
  /** A Sitecore API answered a call with an HTTP error status. The API package raises it, as an `APIError`. */
  API_ERROR = 'API_ERROR',
}

/**
 * The page that explains every error code. {@link CoreError.docsUrl} points at the section of the
 * error's code.
 */
export const ERROR_DOCS_URL = 'https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md';

/**
 * For every code: the message of an error created without one, and what the developer can do
 * about it. A factory that knows more, such as the action that timed out, writes its own message.
 */
const ERROR_INFO: Record<ErrorCode, { message: string; suggestion: string }> = {
  [ErrorCode.TIMEOUT]: {
    message: 'Request timed out',
    suggestion:
      'Check that the app runs inside a Sitecore host and that `origin` in ClientSDK.init() matches it. Raise `timeout` for slow operations.',
  },
  [ErrorCode.HANDSHAKE_FAILED]: {
    message: 'Failed to establish connection',
    suggestion:
      'Check that the app runs inside a Sitecore host, in an iframe, and that `origin` in ClientSDK.init() is the origin of that host.',
  },
  [ErrorCode.INVALID_ORIGIN]: {
    message: 'Invalid message origin',
    suggestion:
      'Messages are accepted from the expected origin only. Pass the origin of the page on the other side, with `https:`, or `http://localhost` during development.',
  },
  [ErrorCode.UNKNOWN_ERROR]: {
    message: 'Unknown error',
    suggestion: 'The other side reported a failure without details. Try again, and report it with the action name if it keeps happening.',
  },
  [ErrorCode.INVALID_REQUEST]: {
    message: 'Invalid request',
    suggestion: 'Check the parameters of the call against the documentation of the action. `details.reason`, when set, names what is wrong.',
  },
  [ErrorCode.METHOD_NOT_FOUND]: {
    message: 'Method not found',
    suggestion: 'The other side has no handler for this action. Check the action name, and that the host is on a version that has it.',
  },
  [ErrorCode.NOT_SUPPORTED]: {
    message: 'Not supported here',
    suggestion: 'This host can\'t perform the action. Check client.supports() before calling it, or handle this error.',
  },
  [ErrorCode.EXECUTION_ERROR]: {
    message: 'Method execution failed',
    suggestion: 'The other side failed while it handled the request. The message says what failed there.',
  },
  [ErrorCode.INVALID_STATE]: {
    message: 'Invalid state',
    suggestion: 'The call is not possible in the current state. The message says which state is missing.',
  },
  [ErrorCode.NOT_INITIALIZED]: {
    message: 'SDK not properly initialized',
    suggestion: 'Use the SDK only after its initialization has completed: await ClientSDK.init() in an app.',
  },
  [ErrorCode.ALREADY_INITIALIZED]: {
    message: 'SDK is already initialized',
    suggestion: 'Initialize the SDK once and reuse the instance.',
  },
  [ErrorCode.NOT_CONNECTED]: {
    message: 'Not connected',
    suggestion: 'Wait until the connection is established before sending, and do not use an instance after destroy().',
  },
  [ErrorCode.INITIALIZATION_ERROR]: {
    message: 'Initialization failed',
    suggestion: 'Check the options passed at initialization.',
  },
  [ErrorCode.TOKEN_ERROR]: {
    message: 'Failed to get an access token',
    suggestion: 'Check the function that provides the access token, and that the user or the app is still signed in.',
  },
  [ErrorCode.IFRAME_ERROR]: {
    message: 'The app could not be loaded in its iframe',
    suggestion: 'Check that the app URL is reachable and may be shown in an iframe by this host.',
  },
  [ErrorCode.API_ERROR]: {
    message: 'The API answered with an error',
    suggestion: 'The status and the body of the error say what the API refused. Check the parameters of the call against the documentation of the API.',
  },
};

const hasOwn = (object: object, key: PropertyKey) => Object.prototype.hasOwnProperty.call(object, key);

/** The suggestion every error with this code gets when it has none of its own. */
export function defaultSuggestion(code: string): string | undefined {
  return hasOwn(ERROR_INFO, code) ? ERROR_INFO[code as ErrorCode].suggestion : undefined;
}

/**
 * Marks SDK errors, so they can be recognised across bundled copies of core, where `instanceof`
 * fails. The value names the class.
 */
const ERROR_BRAND = Symbol.for('sitecore.mkp.error');

/**
 * Interface for SDK errors that includes an error code and optional details.
 * All errors thrown by the SDK will implement this interface.
 */
export interface SDKError extends Error {
  code: ErrorCode;
  details?: unknown;
  /** What the developer can do about the error */
  suggestion?: string;
  /** The action the error belongs to, such as `pages.context` */
  action?: string;
  /** A page that explains the error */
  docsUrl?: string;
}

/**
 * Optional context for a {@link CoreError}. `suggestion` and `action` also cross to the other
 * window when a request handler throws the error.
 */
export interface CoreErrorOptions {
  suggestion?: string;
  action?: string;
  docsUrl?: string;
}

/** What {@link CoreError.timeout} knows about the request. */
export interface TimeoutContext {
  /** The action that got no answer, such as `pages.context:query` */
  action?: string;
  /** How long the request waited */
  timeoutMs?: number;
}

/** What {@link CoreError.handshakeFailed} knows about the handshake. */
export interface HandshakeFailureContext {
  /** How long the client waited for an answer */
  timeoutMs?: number;
  /** Why the host refused the handshake, when it answered `success: false` */
  reason?: string;
}

/**
 * Core error class that implements the SDKError interface.
 * Provides static factory methods for creating common error types.
 *
 * Every error has a `code`, and a `suggestion` and a `docsUrl` for the codes this version knows.
 * Match on `code`, not on the message text.
 *
 * @example
 * ```typescript
 * // Creating a timeout error
 * throw CoreError.timeout({ action: 'pages.context:query', timeoutMs: 30000 });
 *
 * // Creating a method not found error
 * throw CoreError.methodNotFound('pages.context');
 * ```
 */
export class CoreError extends Error implements SDKError {
  declare suggestion?: string;
  declare action?: string;
  declare docsUrl?: string;

  constructor(
    public code: ErrorCode,
    message?: string,
    public details?: unknown,
    options?: CoreErrorOptions,
  ) {
    const known = hasOwn(ERROR_INFO, code);
    super(message ?? (known ? ERROR_INFO[code].message : String(code)));
    this.name = 'CoreError';
    const suggestion = options?.suggestion ?? defaultSuggestion(code);
    if (suggestion !== undefined) this.suggestion = suggestion;
    if (options?.action !== undefined) this.action = options.action;
    const docsUrl = options?.docsUrl ?? (known ? `${ERROR_DOCS_URL}#${code}` : undefined);
    if (docsUrl !== undefined) this.docsUrl = docsUrl;
  }

  /**
   * Creates a timeout error.
   * @param context - The action that got no answer, and how long the request waited
   */
  static timeout(context: TimeoutContext = {}): CoreError {
    const { action, timeoutMs } = context;
    const what = action ? `Request "${action.split(':')[0]}"` : 'Request';
    const after = timeoutMs !== undefined ? ` after ${timeoutMs} ms` : '';
    return new CoreError(ErrorCode.TIMEOUT, `${what} timed out${after}`, { ...context }, { action });
  }

  /**
   * Creates a handshake failed error: no host answered, or the host refused.
   * @param context - How long the client waited, or why the host refused
   */
  static handshakeFailed(context: HandshakeFailureContext = {}): CoreError {
    const { timeoutMs, reason } = context;
    let message = ERROR_INFO[ErrorCode.HANDSHAKE_FAILED].message;
    if (reason !== undefined) message = `The host refused the handshake: ${reason}`;
    else if (timeoutMs !== undefined) message = `No host answered the handshake within ${timeoutMs} ms`;
    return new CoreError(ErrorCode.HANDSHAKE_FAILED, message, { ...context });
  }

  /**
   * Creates an invalid origin error.
   * @param origin - The invalid origin that was detected
   * @param expected - The origin messages are accepted from, when one is set
   */
  static invalidOrigin(origin: string, expected?: string): CoreError {
    return new CoreError(
      ErrorCode.INVALID_ORIGIN,
      expected
        ? `Invalid message origin: ${origin}. Expected ${expected}`
        : `Invalid message origin: ${origin}`,
      expected ? { origin, expected } : { origin },
    );
  }

  /**
   * Creates a not initialized error.
   */
  static notInitialized(): CoreError {
    return new CoreError(ErrorCode.NOT_INITIALIZED);
  }

  /**
   * Creates an already initialized error.
   */
  static alreadyInitialized(): CoreError {
    return new CoreError(ErrorCode.ALREADY_INITIALIZED);
  }

  /**
   * Creates a method not found error: this side has no handler for the action.
   * @param action - The action nobody handles, as it was requested
   */
  static methodNotFound(action: string): CoreError {
    return new CoreError(
      ErrorCode.METHOD_NOT_FOUND,
      `No handler found for request action "${action}".`,
      undefined,
      { action },
    );
  }

  /**
   * Creates a not supported error: the action exists, but this side can't perform it.
   * @param action - The action that isn't supported, such as `pages.reloadCanvas`
   * @param suggestion - Optional advice for the developer
   */
  static notSupported(action: string, suggestion?: string): CoreError {
    return new CoreError(
      ErrorCode.NOT_SUPPORTED,
      `"${action}" is not supported here.`,
      undefined,
      { action, suggestion },
    );
  }

  /**
   * Creates an execution error.
   * @param error - The underlying error that caused the execution failure
   */
  static executionError(error: unknown): CoreError {
    return new CoreError(ErrorCode.EXECUTION_ERROR, undefined, error);
  }

  /**
   * Creates a token error: an access token could not be fetched.
   * @param cause - What the token provider threw. It stays in `details` on this side.
   */
  static tokenError(cause?: unknown): CoreError {
    const reason = cause instanceof Error ? cause.message : typeof cause === 'string' ? cause : undefined;
    return new CoreError(
      ErrorCode.TOKEN_ERROR,
      reason ? `Failed to get an access token: ${reason}` : undefined,
      cause,
    );
  }
}

// On the prototype, so the brand never shows up in logs, clones or comparisons of an error.
Object.defineProperty(CoreError.prototype, ERROR_BRAND, { value: 'CoreError' });

/**
 * Whether a value is an SDK error. Unlike `instanceof CoreError`, it also recognises an error
 * created by another copy of core in the same page, which happens when two packages bundle
 * their own.
 */
export function isCoreError(error: unknown): error is CoreError {
  return (
    typeof error === 'object' &&
    error !== null &&
    typeof (error as Record<PropertyKey, unknown>)[ERROR_BRAND] === 'string'
  );
}
