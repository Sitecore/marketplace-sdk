import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { CoreSDK, createLogger } from '../index';
import { EventEmitter } from '../event-emitter';
import { source } from './shared';

const LEVELS = ['debug', 'info', 'warn', 'error'] as const;

function sink() {
  return { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
}

describe('createLogger', () => {
  let consoleSpies: Record<(typeof LEVELS)[number], ReturnType<typeof vi.spyOn>>;

  beforeEach(() => {
    consoleSpies = Object.fromEntries(
      LEVELS.map((level) => [level, vi.spyOn(console, level).mockImplementation(() => {})]),
    ) as typeof consoleSpies;
  });

  afterEach(() => vi.restoreAllMocks());

  test.each([[undefined], [{}], [{ debug: false }], [{ debug: undefined }]])(
    'logs warnings and errors only by default (%o)',
    (options) => {
      const logger = createLogger(options);
      LEVELS.forEach((level) => logger[level](`a ${level} line`, { detail: 1 }));

      expect(consoleSpies.debug).not.toHaveBeenCalled();
      expect(consoleSpies.info).not.toHaveBeenCalled();
      expect(consoleSpies.warn).toHaveBeenCalledExactlyOnceWith('a warn line', { detail: 1 });
      expect(consoleSpies.error).toHaveBeenCalledExactlyOnceWith('a error line', { detail: 1 });
    },
  );

  test('logs everything with debug: true', () => {
    const logger = createLogger({ debug: true });
    LEVELS.forEach((level) => logger[level](`a ${level} line`));

    for (const level of LEVELS) {
      expect(consoleSpies[level]).toHaveBeenCalledExactlyOnceWith(`a ${level} line`);
    }
  });

  test('only true turns debug on', () => {
    const logger = createLogger({ debug: 'yes' as unknown as boolean });
    logger.debug('a debug line');
    expect(consoleSpies.debug).not.toHaveBeenCalled();
  });

  test('sends the lines to a custom logger instead of the console, by the same switch', () => {
    const quiet = sink();
    const verbose = sink();
    LEVELS.forEach((level) => createLogger({ logger: quiet })[level]('line'));
    LEVELS.forEach((level) => createLogger({ logger: verbose, debug: true })[level]('line'));

    expect(quiet.debug).not.toHaveBeenCalled();
    expect(quiet.info).not.toHaveBeenCalled();
    expect(quiet.warn).toHaveBeenCalledExactlyOnceWith('line');
    expect(quiet.error).toHaveBeenCalledExactlyOnceWith('line');
    for (const level of LEVELS) expect(verbose[level]).toHaveBeenCalledExactlyOnceWith('line');
    for (const level of LEVELS) expect(consoleSpies[level]).not.toHaveBeenCalled();
  });

  test('calls a console method that was replaced after the logger was created', () => {
    const logger = createLogger();
    const replaced = vi.fn();
    consoleSpies.warn.mockImplementation(replaced);
    logger.warn('late');
    expect(replaced).toHaveBeenCalledWith('late');
  });
});

describe('core logs through its logger', () => {
  const targetOrigin = 'https://host.sitecorecloud.io';
  const selfOrigin = 'https://app.example.com';
  let core: CoreSDK | undefined;

  afterEach(() => {
    core?.destroy();
    core = undefined;
    vi.restoreAllMocks();
  });

  function hostWith(config: { debug?: boolean; logger?: ReturnType<typeof sink> }) {
    const target = { postMessage: vi.fn() } as unknown as Window;
    core = new CoreSDK({ target, targetOrigin, selfOrigin, ...config });
    core.initialize({ type: 'host', targetOrigin, selfOrigin, version: '1' });
    return core;
  }

  const dispatch = (data: Record<string, unknown>, origin = targetOrigin) =>
    window.dispatchEvent(new MessageEvent('message', { data: { source, ...data }, origin }));

  const event = { id: 'e1', type: 'event', event: 'client.route', payload: { route: '/a' }, timestamp: 1 };

  test('by default a message leaves nothing on the console', () => {
    const spies = LEVELS.map((level) => vi.spyOn(console, level).mockImplementation(() => {}));
    hostWith({});
    dispatch(event);

    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });

  test('with debug: true each message is logged, with its payload', () => {
    const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
    hostWith({ debug: true });
    dispatch(event);

    expect(JSON.stringify(debug.mock.calls)).toContain('"route":"/a"');
  });

  test('a message from another origin is a warning, also without debug', () => {
    const logger = sink();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    hostWith({ logger });
    dispatch(event, 'https://other.example');

    expect(logger.warn).toHaveBeenCalledTimes(1);
    expect(String(logger.warn.mock.calls[0][0])).toContain('Invalid message origin: https://other.example');
    expect(warn).not.toHaveBeenCalled();
  });

  test('an event that arrives before the handshake is a warning without its payload', () => {
    const quiet = sink();
    const verbose = sink();
    for (const [logger, debug] of [[quiet, false], [verbose, true]] as const) {
      const target = { postMessage: vi.fn() } as unknown as Window;
      core?.destroy();
      core = new CoreSDK({ target, targetOrigin, selfOrigin, logger, debug });
      core.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      dispatch({ ...event, event: 'pages.context', payload: { pageInfo: { name: 'Salary review 2026' } } });
    }

    expect(quiet.warn.mock.calls).toEqual([
      ['[client PostMessageBridge] Ignoring event "pages.context", not connected yet'],
    ]);
    expect(quiet.debug).not.toHaveBeenCalled();
    // With debug on, the payload is in the debug lines, and still not in the warning.
    expect(JSON.stringify(verbose.debug.mock.calls)).toContain('Salary review 2026');
    expect(JSON.stringify(verbose.warn.mock.calls)).not.toContain('Salary');
  });

  // A host asks a page whether it is connected with a request, and expects no answer from a
  // client that is not. That is not something to warn about.
  test('a request that arrives before the handshake is logged at debug level only', () => {
    const quiet = sink();
    const verbose = sink();
    for (const [logger, debug] of [[quiet, false], [verbose, true]] as const) {
      const target = { postMessage: vi.fn() } as unknown as Window;
      core?.destroy();
      core = new CoreSDK({ target, targetOrigin, selfOrigin, logger, debug });
      core.initialize({ type: 'client', targetOrigin, selfOrigin, version: '1' });
      dispatch({ id: 'r1', type: 'request', action: 'host.ping', payload: { token: 'secret' }, timestamp: 1 });
      expect(target.postMessage).not.toHaveBeenCalled();
    }

    for (const level of LEVELS) expect(quiet[level]).not.toHaveBeenCalled();
    expect(verbose.warn).not.toHaveBeenCalled();
    expect(JSON.stringify(verbose.debug.mock.calls)).toContain('host.ping');
  });

  test('an error thrown by an event handler or a handshake handler goes to the logger', () => {
    const logger = sink();
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const host = hostWith({ logger });
    host.on('client.route', () => {
      throw new Error('handler failed');
    });
    host.onHandshake(() => {
      throw new Error('handshake handler failed');
    });

    dispatch(event);
    dispatch({
      id: 'h1',
      type: 'handshake',
      event: 'handshake:init',
      handshakeType: 'request',
      sdkType: 'client',
      version: '1',
      timestamp: 1,
    });

    expect(logger.error).toHaveBeenCalledTimes(2);
    expect(error).not.toHaveBeenCalled();
  });

  test('an event emitter created without a logger reports to the console', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const emitter = new EventEmitter();
    emitter.on('x', () => {
      throw new Error('boom');
    });
    emitter.emit('x', 1);

    expect(error).toHaveBeenCalledTimes(1);
  });
});
