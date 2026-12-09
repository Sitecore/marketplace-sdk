import { describe, expectTypeOf, test } from 'vitest';

import type { APIClient, HostClient, Sites, Transport } from '../index';
import { createAPIClient, hostTransport } from '../index';
import { createAPIServerClient, httpTransport } from '../server';
import { createSitesClient, type SitesClient } from '../clients/sites';

declare const api: APIClient;
declare const client: HostClient;

describe('the API client', () => {
  test('is the same type in an app and on a server', () => {
    expectTypeOf(createAPIClient(client)).toEqualTypeOf<APIClient>();
    expectTypeOf(createAPIServerClient({ getAccessToken: () => 'token' })).toEqualTypeOf<APIClient>();
  });

  test('is created without a promise on a server', () => {
    expectTypeOf(createAPIServerClient).returns.not.toExtend<Promise<unknown>>();
  });

  test('has a client per API, and each takes either transport', () => {
    expectTypeOf(api.sites).toEqualTypeOf<SitesClient>();
    expectTypeOf(createSitesClient).parameter(0).toEqualTypeOf<Transport>();
    expectTypeOf(hostTransport(client)).toEqualTypeOf<Transport>();
    expectTypeOf(httpTransport({ getAccessToken: async () => 'token' })).toEqualTypeOf<Transport>();
  });

  test('types the parameters of an operation', () => {
    api.sites.listSites();
    api.sites.listSites({ query: { sitecoreContextId: 'ctx' }, timeoutMs: 1000, headers: { 'x-id': '1' } });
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

  test('types what the API answers', async () => {
    const result = await api.sites.listSites();
    expectTypeOf(result.response).toEqualTypeOf<Response>();
    if (result.error === undefined) {
      expectTypeOf(result.data).toEqualTypeOf<Array<Sites.Site>>();
    } else {
      expectTypeOf(result.error).toEqualTypeOf<Sites.ProblemDetails>();
    }
  });
});
