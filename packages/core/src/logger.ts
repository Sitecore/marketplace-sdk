/**
 * Where the SDK's log lines go. `console` fits, and so does any object with these four methods.
 */
export interface Logger {
  debug(...args: unknown[]): void;
  info(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  error(...args: unknown[]): void;
}

/**
 * The logging options every SDK entry point takes.
 */
export interface LoggerOptions {
  /**
   * `true` logs everything, including the payload of every message. `false`, the default, logs
   * warnings and errors only.
   */
  debug?: boolean;
  /** Receives the log lines instead of `console`. The `debug` switch still applies. */
  logger?: Logger;
}

/**
 * Creates the logger the SDK packages use. Core, the client SDK and the API package all log
 * through one of these, so a single `debug` switch controls them.
 *
 * - `debug` and `info` lines are dropped unless `debug` is `true`.
 * - `warn` and `error` lines always go out.
 */
export function createLogger(options: LoggerOptions = {}): Logger {
  const verbose = options.debug === true;
  // Read on every call, so a `console` method replaced later, for example by a test or by a
  // monitoring tool, is the one that gets called.
  const sink = (): Logger => options.logger ?? console;
  return {
    debug: (...args) => {
      if (verbose) sink().debug(...args);
    },
    info: (...args) => {
      if (verbose) sink().info(...args);
    },
    warn: (...args) => sink().warn(...args),
    error: (...args) => sink().error(...args),
  };
}
