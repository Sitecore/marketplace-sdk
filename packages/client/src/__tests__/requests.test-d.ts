import { describe, expectTypeOf, test } from 'vitest';
import type {
  ApplicationContext,
  ClientSDK,
  MutationOptions,
  PagesContext,
  QueryOptions,
  UrlStateGetResponse,
  UrlStateSetResponse,
} from '../index';
import type * as publicApi from '../index';

declare const client: ClientSDK;

describe('client.query()', () => {
  test('resolves with the data of the key', () => {
    expectTypeOf(client.query('application.context')).resolves.toEqualTypeOf<ApplicationContext>();
    expectTypeOf(client.query('pages.context')).resolves.toEqualTypeOf<PagesContext>();
    expectTypeOf(client.query('application.urlState')).resolves.toEqualTypeOf<UrlStateGetResponse>();
  });

  test('has no result wrapper: an error is thrown, not returned', async () => {
    const app = await client.query('application.context');
    // @ts-expect-error removed in 1.0: the answer is the data
    void app.data;
    // @ts-expect-error removed in 1.0: a failed query throws
    void app.isError;
    // @ts-expect-error removed in 1.0: a failed query throws
    void app.error;
    // @ts-expect-error removed in 1.0: call query() again
    void app.refetch;

    expectTypeOf(app.id).toBeString();
  });

  test('takes params and a timeout only', () => {
    expectTypeOf<keyof QueryOptions<'application.context'>>().toEqualTypeOf<'params' | 'timeoutMs'>();
    // @ts-expect-error not a query key
    client.query('pages.reloadCanvas');
  });
});

describe('client.mutate()', () => {
  test('resolves with the answer of the key', () => {
    expectTypeOf(client.mutate('pages.reloadCanvas')).resolves.toBeVoid();
    expectTypeOf(
      client.mutate('application.urlState', { params: { state: { tab: 'seo' } } }),
    ).resolves.toEqualTypeOf<UrlStateSetResponse>();
  });

  test('takes params and a timeout only: the callbacks are gone', () => {
    expectTypeOf<keyof MutationOptions<'pages.context'>>().toEqualTypeOf<'params' | 'timeoutMs'>();
    // @ts-expect-error removed in 1.0: await the mutation
    client.mutate('pages.reloadCanvas', { onSuccess: () => {} });
    // @ts-expect-error removed in 1.0: catch the error the mutation throws
    client.mutate('pages.reloadCanvas', { onError: () => {} });
    // @ts-expect-error the params of pages.context have no such field
    client.mutate('pages.context', { params: { page: 'page-2' } });
  });
});

describe('the result types of 0.x', () => {
  test('are no longer exported', () => {
    // @ts-expect-error removed in 1.0
    expectTypeOf<publicApi.QueryResult<'application.context'>>();
    // @ts-expect-error removed in 1.0
    expectTypeOf<publicApi.BaseQueryResult>();
    // @ts-expect-error removed in 1.0
    expectTypeOf<publicApi.QueryStatus>();
    // @ts-expect-error removed in 1.0: use QueryOptions
    expectTypeOf<publicApi.BaseQueryOptions>();
    // @ts-expect-error removed in 1.0: use MutationOptions
    expectTypeOf<publicApi.BaseMutationOptions>();
  });
});
