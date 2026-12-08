import { afterEach, describe, expect, it, vi } from 'vitest';
import { CoreSDK } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';

const LEVELS = ['debug', 'info', 'warn', 'error', 'log'] as const;
const ANSWER = { id: 'app-1', url: 'https://app.example.com', organizationId: 'org-secret' };

function sink() {
  return { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
}

function spyOnConsole() {
  return Object.fromEntries(
    LEVELS.map((level) => [level, vi.spyOn(console, level).mockImplementation(() => {})]),
  ) as Record<(typeof LEVELS)[number], ReturnType<typeof vi.spyOn>>;
}

/** The clients of the running test. Each listens on the window until its core is destroyed. */
const clients: ClientSDK[] = [];

function clientWith(config: { debug?: boolean; logger?: ReturnType<typeof sink> } = {}) {
  const client = new ClientSDK({
    target: window.parent,
    targetOrigin: 'https://host.app',
    selfOrigin: 'https://app.example.com',
    ...config,
  });
  clients.push(client);
  const request = vi.spyOn(client['coreSdk'], 'request');
  return { client, request };
}

afterEach(() => {
  clients.splice(0).forEach((client) => client['coreSdk'].destroy());
  vi.restoreAllMocks();
});

describe('client logging', () => {
  it('is quiet by default: a query and a mutation leave nothing on the console', async () => {
    const consoleSpies = spyOnConsole();
    const { client, request } = clientWith();
    request.mockResolvedValue(ANSWER);

    await client.query('application.context');
    await client.mutate('pages.reloadCanvas');

    for (const level of LEVELS) expect(consoleSpies[level]).not.toHaveBeenCalled();
  });

  it('leaves a failed request to its caller: nothing on the console by default', async () => {
    const consoleSpies = spyOnConsole();
    const { client, request } = clientWith();
    const failure = new Error('host failed');
    request.mockRejectedValue(failure);

    await expect(client.query('application.context')).rejects.toBe(failure);
    await expect(client.mutate('pages.reloadCanvas')).rejects.toBe(failure);

    for (const level of LEVELS) expect(consoleSpies[level]).not.toHaveBeenCalled();
  });

  it('with debug: true logs a failed request, at debug level', async () => {
    const consoleSpies = spyOnConsole();
    const { client, request } = clientWith({ debug: true });
    const failure = new Error('host failed');
    request.mockRejectedValue(failure);

    await expect(client.query('application.context')).rejects.toBe(failure);

    expect(consoleSpies.debug).toHaveBeenCalledWith('Query (application.context) error:', failure);
    expect(consoleSpies.error).not.toHaveBeenCalled();
  });

  it('with debug: true logs the answers, at debug level only', async () => {
    const consoleSpies = spyOnConsole();
    const { client, request } = clientWith({ debug: true });
    request.mockResolvedValue(ANSWER);

    await client.query('application.context');
    await client.mutate('pages.context', { params: { itemId: 'page-2' } });

    expect(JSON.stringify(consoleSpies.debug.mock.calls)).toContain('org-secret');
    for (const level of ['info', 'warn', 'error', 'log'] as const) {
      expect(JSON.stringify(consoleSpies[level].mock.calls)).not.toContain('org-secret');
    }
  });

  it('sends its lines, and core’s, to a custom logger', async () => {
    const consoleSpies = spyOnConsole();
    const logger = sink();
    const { client, request } = clientWith({ debug: true, logger });
    request.mockResolvedValue(ANSWER);

    await client.query('application.context');
    // Core warns about a message from an origin other than the host's.
    window.dispatchEvent(
      new MessageEvent('message', {
        data: { source: 'sitecore-marketplace-sdk', id: 'e1', type: 'event', event: 'pages.context' },
        origin: 'https://other.example',
      }),
    );

    expect(logger.debug).toHaveBeenCalledWith('Query (application.context) success:', ANSWER);
    expect(String(logger.warn.mock.calls[0]?.[0])).toContain('Invalid message origin');
    for (const level of LEVELS) expect(consoleSpies[level]).not.toHaveBeenCalled();
  });

  it('init() passes debug and logger on', async () => {
    vi.spyOn(CoreSDK.prototype, 'initialize').mockImplementation(() => {});
    vi.spyOn(CoreSDK.prototype, 'connect').mockResolvedValue();
    const logger = sink();

    const client = await ClientSDK.init({
      target: window.parent,
      origin: 'https://host.app',
      debug: true,
      logger,
    });

    clients.push(client);

    expect(client['config']).toMatchObject({ debug: true, logger });
    expect(logger.info).toHaveBeenCalledWith('Client handshake successful.');
  });
});
