import { describe, expectTypeOf, test } from 'vitest';

import type { CoreError } from '@sitecore-marketplace-sdk/core';

import type { APIClient, HostClient, RawResult, Sites, Transport } from '../index';
import { APIError, createAPIClient, hostTransport, isAPIError } from '../index';
import { createAPIServerClient, httpTransport } from '../server';
import { createSitesClient, type SitesClient } from '../clients/sites';

declare const api: APIClient;
declare const client: HostClient;

describe('the API client', () => {
  test('is the same type in an app and on a server', () => {
    expectTypeOf(createAPIClient(client)).toEqualTypeOf<APIClient>();
    expectTypeOf(
      createAPIServerClient({ getAccessToken: () => 'token' }),
    ).toEqualTypeOf<APIClient>();
  });

  test('is created without a promise on a server', () => {
    expectTypeOf(createAPIServerClient).returns.not.toExtend<Promise<unknown>>();
  });

  test('takes the server options, and a getAccessToken with or without the refresh flag', () => {
    createAPIServerClient({
      getAccessToken: async ({ forceRefresh } = {}) => (forceRefresh ? 'new' : 'kept'),
      baseUrl: 'https://edge-platform.sitecorecloud.io',
      timeout: 30_000,
      retry: { retries: 2, on: [429, 502, 503, 504] },
      headers: { 'x-correlation-id': 'c-1' },
      debug: false,
      logger: console,
      fetch: (request) => fetch(request),
    });
    // @ts-expect-error getAccessToken is required
    createAPIServerClient({});
    // @ts-expect-error retries is a number
    createAPIServerClient({ getAccessToken: () => 't', retry: { retries: 'two' } });
  });

  test('has a client per API, and each takes either transport', () => {
    expectTypeOf(api.sites).toEqualTypeOf<SitesClient>();
    expectTypeOf(createSitesClient).parameter(0).toEqualTypeOf<Transport>();
    expectTypeOf(hostTransport(client)).toEqualTypeOf<Transport>();
    expectTypeOf(httpTransport({ getAccessToken: async () => 'token' })).toEqualTypeOf<Transport>();
  });

  test('types the parameters of an operation', () => {
    api.sites.listSites();
    api.sites.listSites({
      query: { sitecoreContextId: 'ctx' },
      timeoutMs: 1000,
      headers: { 'x-id': '1' },
    });
    api.pages.retrievePage({ path: { pageId: 'p' }, query: { site: 's', language: 'en' } });

    // @ts-expect-error unknown query parameter
    api.sites.listSites({ query: { sitecoreContext: 'ctx' } });
    // @ts-expect-error retrievePage has required parameters
    api.pages.retrievePage();
    // @ts-expect-error the path parameter is missing
    api.pages.retrievePage({ query: { site: 's', language: 'en' } });
    // @ts-expect-error unknown operation
    api.sites.listSitez();
    // @ts-expect-error unknown API
    void api.xmapp;
  });

  test('leaves what belongs to the transport out of the options of a call', () => {
    // @ts-expect-error the HTTP client is not an option of a call
    api.sites.listSites({ client: {} });
    // @ts-expect-error fetch belongs to the transport
    api.sites.listSites({ fetch: globalThis.fetch });
    // @ts-expect-error the base URL belongs to the transport
    api.sites.listSites({ baseUrl: 'https://example.com' });
  });

  test('resolves with the data of the operation', () => {
    expectTypeOf(api.sites.listSites()).resolves.toEqualTypeOf<Array<Sites.Site>>();
    expectTypeOf(
      api.sites.listSites({ query: { sitecoreContextId: 'ctx' } }),
    ).resolves.toEqualTypeOf<Array<Sites.Site>>();
    expectTypeOf(api.sites.listSites({ raw: false })).resolves.toEqualTypeOf<Array<Sites.Site>>();
    expectTypeOf(
      api.sites.deleteSite({ path: { siteId: 's' } }),
    ).resolves.toEqualTypeOf<Sites.DeleteSiteResponse>();
  });

  test('resolves with the data and the response when the call sets raw', () => {
    expectTypeOf(api.sites.listSites({ raw: true })).resolves.toEqualTypeOf<
      RawResult<Array<Sites.Site>>
    >();
    expectTypeOf(
      api.pages.retrievePage({
        path: { pageId: 'p' },
        query: { site: 's', language: 'en' },
        raw: true,
      }),
    ).resolves.toHaveProperty('response');

    const raw = true as boolean;
    expectTypeOf(api.sites.listSites({ raw })).resolves.toEqualTypeOf<
      Array<Sites.Site> | RawResult<Array<Sites.Site>>
    >();
  });

  test("resolves with the body as a stream when the call sets parseAs: 'stream'", () => {
    expectTypeOf(api.sites.listSites({ parseAs: 'stream' })).resolves.toEqualTypeOf<
      ReadableStream<Uint8Array>
    >();
    expectTypeOf(api.sites.listSites({ parseAs: 'stream', raw: true })).resolves.toEqualTypeOf<
      RawResult<ReadableStream<Uint8Array>>
    >();
    const raw = true as boolean;
    expectTypeOf(api.sites.listSites({ parseAs: 'stream', raw })).resolves.toEqualTypeOf<
      ReadableStream<Uint8Array> | RawResult<ReadableStream<Uint8Array>>
    >();
    // @ts-expect-error only 'stream' changes how the body is read
    api.sites.listSites({ parseAs: 'text' });
  });

  test('gives ReturnType and Parameters of a method the plain call', () => {
    type ListSites = typeof api.sites.listSites;
    expectTypeOf<Awaited<ReturnType<ListSites>>>().toEqualTypeOf<Array<Sites.Site>>();
    // No argument, or the parameters alone: neither parseAs nor raw is required.
    expectTypeOf<undefined>().toExtend<Parameters<ListSites>[0]>();
    expectTypeOf<{ query: { sitecoreContextId: string } }>().toExtend<
      NonNullable<Parameters<ListSites>[0]>
    >();
    type RetrieveSite = typeof api.sites.retrieveSite;
    expectTypeOf<Awaited<ReturnType<RetrieveSite>>>().toEqualTypeOf<Sites.RetrieveSiteResponse>();
  });

  test('resolves with the data when the options are typed any', () => {
    const options = {} as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    expectTypeOf(api.sites.listSites(options)).resolves.toEqualTypeOf<Array<Sites.Site>>();
  });

  test('types an error of the API', () => {
    // What a catch block gets: unknown until isAPIError() narrows it.
    const narrow = (error: unknown) => {
      if (isAPIError(error)) {
        expectTypeOf(error).toEqualTypeOf<APIError>();
        expectTypeOf(error.status).toEqualTypeOf<number>();
        expectTypeOf(error.operation).toEqualTypeOf<string>();
        expectTypeOf(error.body).toEqualTypeOf<unknown>();
        expectTypeOf(error.requestId).toEqualTypeOf<string | undefined>();
        expectTypeOf(error.retryable).toEqualTypeOf<boolean>();
        expectTypeOf(error.suggestion).toEqualTypeOf<string | undefined>();
      }
    };
    expectTypeOf(narrow).parameter(0).toBeUnknown();
    expectTypeOf<APIError>().toExtend<CoreError>();
  });
});
