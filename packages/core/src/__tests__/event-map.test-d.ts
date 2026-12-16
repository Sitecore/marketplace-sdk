import { describe, expect, expectTypeOf, test } from 'vitest';
import type {
  CanvasSelectionData,
  ContentFieldsUpdatedData,
  ContentLayoutUpdatedData,
  EventMap,
  EventName,
  HostRouteEventData,
  PagesContext,
} from '../shared-types';

describe('EventMap', () => {
  test('lists the five events hosts send, with their payloads', () => {
    expectTypeOf<EventName>().toEqualTypeOf<
      | 'pages.context'
      | 'pages.content.fieldsUpdated'
      | 'pages.content.layoutUpdated'
      | 'pages.canvas.selectionChanged'
      | 'host.route'
    >();
    expectTypeOf<EventMap['pages.context']>().toEqualTypeOf<PagesContext>();
    expectTypeOf<EventMap['pages.content.fieldsUpdated']>().toEqualTypeOf<ContentFieldsUpdatedData>();
    expectTypeOf<EventMap['pages.content.layoutUpdated']>().toEqualTypeOf<ContentLayoutUpdatedData>();
    expectTypeOf<EventMap['pages.canvas.selectionChanged']>().toEqualTypeOf<CanvasSelectionData>();
    expectTypeOf<EventMap['host.route']>().toEqualTypeOf<HostRouteEventData>();
  });

  test('types an emit function by event name', () => {
    const sent: Array<[string, unknown]> = [];
    const emit = <K extends EventName>(event: K, payload: EventMap[K]) => sent.push([event, payload]);

    emit('host.route', { route: '/settings' });
    emit('pages.context', { siteInfo: { name: 'site' }, pageInfo: { id: 'page' } });
    // @ts-expect-error unknown event name
    emit('pages.saved', {});
    // @ts-expect-error wrong payload for host.route
    emit('host.route', { path: '/settings' });

    expect(sent.map(([event]) => event)).toEqual(['host.route', 'pages.context', 'pages.saved', 'host.route']);
  });
});
