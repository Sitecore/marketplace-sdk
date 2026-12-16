import { afterEach, describe, expect, it, vi } from 'vitest';
import { CoreError, ErrorCode } from '@sitecore-marketplace-sdk/core';
import type { CanvasSelectedComponent, CanvasSelectionData, PagesContext } from '../sdk-types';
import { deferred, flush, testClient } from './test-client';

const PAGE_1: PagesContext = { pageInfo: { id: 'page-1' } };
const PAGE_2: PagesContext = { pageInfo: { id: 'page-2' } };
const PAGE_3: PagesContext = { pageInfo: { id: 'page-3' } };

function quietConsole() {
  for (const level of ['debug', 'info', 'warn', 'error'] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
}

afterEach(() => vi.restoreAllMocks());

describe('client.on()', () => {
  it('calls the handler with the payload of each event', () => {
    const { client, emit } = testClient();
    const onFields = vi.fn();
    const onRoute = vi.fn();
    client.on('pages.content.fieldsUpdated', onFields);
    client.on('host.route', onRoute);

    const fields = { itemId: 'item-1', language: 'en', itemVersion: 1, fields: [] };
    emit('pages.content.fieldsUpdated', fields);
    emit('host.route', { route: '/settings' });
    emit('host.route', { route: '/reports' });

    expect(onFields).toHaveBeenCalledExactlyOnceWith(fields);
    expect(onRoute.mock.calls).toEqual([[{ route: '/settings' }], [{ route: '/reports' }]]);
  });

  it('returns a function that removes the listener, and can be called again', () => {
    const { client, emit, listenerCount } = testClient();
    const handler = vi.fn();
    const off = client.on('host.route', handler);

    off();
    off();
    emit('host.route', { route: '/settings' });

    expect(handler).not.toHaveBeenCalled();
    expect(listenerCount('host.route')).toBe(0);
  });

  it('keeps two listeners with the same handler apart', () => {
    const { client, emit } = testClient();
    const handler = vi.fn();
    const offFirst = client.on('host.route', handler);
    client.on('host.route', handler);

    emit('host.route', { route: '/a' });
    expect(handler).toHaveBeenCalledTimes(2);

    // Removing one listener, even twice, leaves the other.
    offFirst();
    offFirst();
    emit('host.route', { route: '/b' });
    expect(handler).toHaveBeenCalledTimes(3);
  });

  it('removes the listener when the signal aborts', () => {
    const { client, emit, listenerCount } = testClient();
    const controller = new AbortController();
    const handler = vi.fn();
    client.on('host.route', handler, { signal: controller.signal });

    emit('host.route', { route: '/a' });
    controller.abort();
    emit('host.route', { route: '/b' });

    expect(handler).toHaveBeenCalledExactlyOnceWith({ route: '/a' });
    expect(listenerCount('host.route')).toBe(0);
  });

  it('adds no listener for a signal that has already aborted', () => {
    const { client, on } = testClient();
    const off = client.on('host.route', vi.fn(), { signal: AbortSignal.abort() });

    expect(on).not.toHaveBeenCalled();
    expect(() => off()).not.toThrow();
  });

  it('can be called before the client is connected, and the listener is kept', async () => {
    const { client, emit, connect } = testClient({ connected: false });
    const handler = vi.fn();
    client.on('pages.context', handler);

    await connect();
    emit('pages.context', PAGE_1);

    expect(handler).toHaveBeenCalledExactlyOnceWith(PAGE_1);
  });
});

describe("client.on('pages.canvas.selectionChanged')", () => {
  const page = { itemId: 'page-id', language: 'en', itemVersion: 2 };
  const component: CanvasSelectedComponent = {
    componentReferenceId: 'rendering-uid',
    componentId: 'rendering-definition-id',
    datasourceId: 'datasource-id',
    placeholderKey: 'headless-main',
  };

  it.each<[string, CanvasSelectionData]>([
    ['a component selection', { ...page, selection: { type: 'component', component } }],
    [
      'a field on the page item (component: null)',
      {
        ...page,
        selection: {
          type: 'field',
          component: null,
          field: { fieldId: 'title-field-id', itemId: 'page-id', itemVersion: 2 },
        },
      },
    ],
    [
      'a placeholder selection',
      {
        ...page,
        selection: { type: 'placeholder', component, placeholder: { placeholderKey: 'headless-main/column-1' } },
      },
    ],
    ['nothing selected (selection: null)', { ...page, selection: null }],
  ])('passes %s to the handler unchanged', (_, data) => {
    const { client, emit } = testClient();
    const handler = vi.fn();
    client.on('pages.canvas.selectionChanged', handler);

    emit('pages.canvas.selectionChanged', data);

    expect(handler).toHaveBeenCalledExactlyOnceWith(data);
  });
});

describe('client.watch()', () => {
  it('delivers the current value, then each update, in order', async () => {
    const { client, request, emit } = testClient();
    request.mockResolvedValue(PAGE_1);
    const values: PagesContext[] = [];
    client.watch('pages.context', (value) => values.push(value));

    await flush();
    emit('pages.context', PAGE_2);
    emit('pages.context', PAGE_3);

    expect(request).toHaveBeenCalledExactlyOnceWith('pages.context:query', undefined);
    expect(values).toEqual([PAGE_1, PAGE_2, PAGE_3]);
  });

  it('listens before it asks, so no update is missed in between', () => {
    const { client, request, on } = testClient();
    client.watch('pages.context', vi.fn());

    expect(on.mock.invocationCallOrder[0]).toBeLessThan(request.mock.invocationCallOrder[0]);
  });

  it('drops an answer that arrives after an update: the update is newer', async () => {
    const { client, request, emit } = testClient();
    const answer = deferred<PagesContext>();
    request.mockReturnValue(answer.promise);
    const values: PagesContext[] = [];
    client.watch('pages.context', (value) => values.push(value));

    emit('pages.context', PAGE_2);
    answer.resolve(PAGE_1);
    await flush();
    emit('pages.context', PAGE_3);

    expect(values).toEqual([PAGE_2, PAGE_3]);
  });

  it('returns a function that stops the watch, and can be called again', async () => {
    const { client, request, emit, listenerCount } = testClient();
    const answer = deferred<PagesContext>();
    request.mockReturnValue(answer.promise);
    const handler = vi.fn();
    const stop = client.watch('pages.context', handler);

    stop();
    stop();
    // Neither the answer that was on its way nor a later update reaches a stopped watch.
    answer.resolve(PAGE_1);
    await flush();
    emit('pages.context', PAGE_2);

    expect(handler).not.toHaveBeenCalled();
    expect(listenerCount('pages.context')).toBe(0);
  });

  it('stops when the signal aborts, and never starts for an aborted one', async () => {
    const { client, request, emit } = testClient();
    request.mockResolvedValue(PAGE_1);
    const controller = new AbortController();
    const handler = vi.fn();
    client.watch('pages.context', handler, { signal: controller.signal });
    await flush();

    controller.abort();
    emit('pages.context', PAGE_2);
    expect(handler).toHaveBeenCalledExactlyOnceWith(PAGE_1);

    request.mockClear();
    client.watch('pages.context', handler, { signal: AbortSignal.abort() });
    expect(request).not.toHaveBeenCalled();
  });

  it('reports to onError that the host could not be asked, and keeps delivering updates', async () => {
    const { client, request, emit } = testClient();
    const notSupported = CoreError.notSupported('pages.context');
    request.mockRejectedValue(notSupported);
    const handler = vi.fn();
    const onError = vi.fn();
    client.watch('pages.context', handler, { onError });

    await flush();
    expect(onError).toHaveBeenCalledExactlyOnceWith(notSupported);
    expect(handler).not.toHaveBeenCalled();

    emit('pages.context', PAGE_2);
    expect(handler).toHaveBeenCalledExactlyOnceWith(PAGE_2);
  });

  it('logs a warning when the host could not be asked and there is no onError', async () => {
    quietConsole();
    const { client, request } = testClient();
    request.mockRejectedValue(new CoreError(ErrorCode.TIMEOUT));
    client.watch('pages.context', vi.fn());

    await flush();
    expect(console.warn).toHaveBeenCalledWith(
      "watch('pages.context') could not read the current value:",
      expect.objectContaining({ code: ErrorCode.TIMEOUT }),
    );
  });

  it('says nothing about a failed answer once the watch has stopped', async () => {
    quietConsole();
    const { client, request } = testClient();
    const answer = deferred<PagesContext>();
    request.mockReturnValue(answer.promise);
    const onError = vi.fn();
    const stop = client.watch('pages.context', vi.fn(), { onError });

    stop();
    answer.reject(new CoreError(ErrorCode.NOT_CONNECTED));
    await flush();

    expect(onError).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('survives a handler that throws on the current value', async () => {
    quietConsole();
    const { client, request, emit } = testClient();
    request.mockResolvedValue(PAGE_1);
    const handler = vi.fn().mockImplementationOnce(() => {
      throw new Error('render failed');
    });
    client.watch('pages.context', handler);

    await flush();
    emit('pages.context', PAGE_2);

    expect(handler).toHaveBeenCalledTimes(2);
    expect(console.error).toHaveBeenCalledWith(
      'Error in the watch handler for pages.context:',
      expect.any(Error),
    );
  });

  it('started before the client is connected, asks once the handshake completes', async () => {
    const { client, request, emit, connect } = testClient({ connected: false });
    request.mockResolvedValue(PAGE_1);
    const values: PagesContext[] = [];
    client.watch('pages.context', (value) => values.push(value));

    await flush();
    expect(request).not.toHaveBeenCalled();

    await connect();
    await flush();
    emit('pages.context', PAGE_2);

    expect(request).toHaveBeenCalledExactlyOnceWith('pages.context:query', undefined);
    expect(values).toEqual([PAGE_1, PAGE_2]);
  });

  it('stopped before the client is connected, never asks', async () => {
    const { client, request, connect } = testClient({ connected: false });
    const stop = client.watch('pages.context', vi.fn());

    stop();
    await connect();
    await flush();

    expect(request).not.toHaveBeenCalled();
  });
});

describe('client.destroy()', () => {
  it('removes every listener that on() and watch() added', async () => {
    const { client, request, emit, listenerCount } = testClient();
    const answer = deferred<PagesContext>();
    request.mockReturnValue(answer.promise);
    const handler = vi.fn();
    client.on('host.route', handler);
    client.on('pages.content.layoutUpdated', handler);
    client.watch('pages.context', handler);

    client.destroy();
    answer.resolve(PAGE_1);
    await flush();
    emit('host.route', { route: '/a' });
    emit('pages.context', PAGE_2);

    expect(handler).not.toHaveBeenCalled();
    expect(listenerCount('host.route')).toBe(0);
    expect(listenerCount('pages.content.layoutUpdated')).toBe(0);
    expect(listenerCount('pages.context')).toBe(0);
  });

  it('leaves nothing for a later handshake to start', async () => {
    const { client, request, connect } = testClient({ connected: false });
    client.watch('pages.context', vi.fn());

    client.destroy();
    await expect(connect()).rejects.toMatchObject({ code: 'NOT_CONNECTED' });
    await flush();

    expect(request).not.toHaveBeenCalled();
  });
});
