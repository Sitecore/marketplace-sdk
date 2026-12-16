import { describe, expectTypeOf, test } from 'vitest';
import type { ClientSDK, HostRouteEventData, QueryKey } from '../index';

declare const client: ClientSDK;

describe('the route APIs', () => {
  test('there is no host.route query: no host ever answered it', () => {
    expectTypeOf<Extract<QueryKey, 'host.route'>>().toBeNever();
    // @ts-expect-error removed in 1.0
    client.query('host.route');
  });

  test('host.route is an event: the host asks the app to show a route', () => {
    client.on('host.route', (data) => expectTypeOf(data).toEqualTypeOf<HostRouteEventData>());
    client.on('host.route', ({ route }) => expectTypeOf(route).toBeString());
  });

  test('setRoute() replaces emitRouteEvent(): it takes a path and returns nothing', () => {
    expectTypeOf(client.setRoute).toEqualTypeOf<(path: string) => void>();
    expectTypeOf(client.setRoute('/settings')).toBeVoid();
    // @ts-expect-error renamed in 1.0: use setRoute()
    void client.emitRouteEvent;
  });
});
