/**
 * Core's console output. `debug: false` keeps warnings only; `true` or unset logs everything,
 * as core did before the switch existed.
 */
export interface CoreLogger {
  debug(...args: unknown[]): void;
  warn(...args: unknown[]): void;
}

export function createCoreLogger(debug?: boolean): CoreLogger {
  const verbose = debug !== false;
  return {
    debug: (...args) => {
      if (verbose) console.debug(...args);
    },
    warn: (...args) => console.warn(...args),
  };
}
