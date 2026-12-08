import { describe, expectTypeOf, test } from 'vitest';
import type {
  ClientSDK,
  ClientSDKInitConfig,
  ContentFieldsUpdatedData,
  ContentLayoutUpdatedData,
  EventName,
  HostRouteEventData,
  PagesContext,
  QueryOptions,
  WatchKey,
} from '../index';

declare const client: ClientSDK;

describe('client.on()', () => {
  test('takes the events hosts send, and types each payload', () => {
    expectTypeOf<EventName>().toEqualTypeOf<
      'pages.context' | 'pages.content.fieldsUpdated' | 'pages.content.layoutUpdated' | 'host.route'
    >();

    client.on('pages.context', (context) => expectTypeOf(context).toEqualTypeOf<PagesContext>());
    client.on('pages.content.fieldsUpdated', (data) =>
      expectTypeOf(data).toEqualTypeOf<ContentFieldsUpdatedData>(),
    );
    client.on('pages.content.layoutUpdated', (data) =>
      expectTypeOf(data).toEqualTypeOf<ContentLayoutUpdatedData>(),
    );
    client.on('host.route', (data) => expectTypeOf(data).toEqualTypeOf<HostRouteEventData>());
    client.on('host.route', ({ route }) => expectTypeOf(route).toBeString());
  });

  test('rejects an event no host sends', () => {
    // @ts-expect-error not an event
    client.on('pages.saved', () => {});
    // @ts-expect-error a query, not an event: no host sends it
    client.on('host.state', () => {});
    // @ts-expect-error the 0.x callback name is not the event name
    client.on('onPageContextUpdate', () => {});
  });

  test('rejects a handler for another event’s payload', () => {
    // @ts-expect-error host.route carries { route }, not a string
    client.on('host.route', (route: string) => route);
    // @ts-expect-error fieldsUpdated has no layout
    client.on('pages.content.fieldsUpdated', ({ layout }) => layout);
  });

  test('returns a function that removes the listener, and takes a signal', () => {
    expectTypeOf(client.on('host.route', () => {})).toEqualTypeOf<() => void>();
    client.on('host.route', () => {}, { signal: new AbortController().signal });
  });
});

describe('client.watch()', () => {
  test('takes only what a host both answers and sends', () => {
    expectTypeOf<WatchKey>().toEqualTypeOf<'pages.context'>();

    const stop = client.watch('pages.context', (context) => {
      expectTypeOf(context).toEqualTypeOf<PagesContext>();
    });
    expectTypeOf(stop).toEqualTypeOf<() => void>();
    client.watch('pages.context', () => {}, {
      signal: new AbortController().signal,
      onError: (error) => expectTypeOf(error).toEqualTypeOf<Error>(),
    });
  });

  test('rejects a key that is only a query or only an event', () => {
    // @ts-expect-error no host sends updates of the host state
    client.watch('host.state', () => {});
    // @ts-expect-error a query only
    client.watch('application.context', () => {});
    // @ts-expect-error an event only: no host answers it as a query
    client.watch('host.route', () => {});
    // @ts-expect-error an event only
    client.watch('pages.content.fieldsUpdated', () => {});
  });
});

describe('what the event model replaced', () => {
  test('a query has no subscription options', () => {
    // @ts-expect-error removed in 1.0: use watch()
    client.query('pages.context', { subscribe: true });
    // @ts-expect-error removed in 1.0: use watch()
    client.query('pages.context', { onSuccess: () => {} });
    // @ts-expect-error removed in 1.0: await the query in try/catch, or pass onError to watch()
    client.query('pages.context', { onError: () => {} });

    expectTypeOf<keyof QueryOptions<'pages.context'>>().toEqualTypeOf<'params' | 'timeoutMs'>();
  });

  test('subscribe() and the init events are gone', () => {
    // @ts-expect-error removed in 1.0: use on()
    void client.subscribe;
    // @ts-expect-error removed in 1.0: use on() and watch() after init
    const config: ClientSDKInitConfig = { target: window, events: {} };
    void config;
  });
});
