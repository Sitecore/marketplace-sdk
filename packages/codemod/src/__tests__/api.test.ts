import { describe, expect, it } from 'vitest';
import { code, errors1x, migrate, migrateOne } from './harness.js';

const UNGUARDED =
  '// TODO(v1): An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.';
const QUERY_RESULT =
  '// TODO(v1): This API call now resolves with what 0.x had in .data.data, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (.isError, .isSuccess, .data.error) with try/catch, and pass raw: true for the response.';
const SERVER_RESULT =
  '// TODO(v1): This API call now resolves with what 0.x had in .data, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (.error) with try/catch, and pass raw: true for the response.';
const QUERY_PASSED_ON =
  '// TODO(v1): This now resolves with what 0.x had in .data.data, and rejects with an APIError when the API answers with an HTTP error status. Check the code that uses it.';

describe('the API package', () => {
  it('moves the imports of xmc and ai to it, and drops experimental_ from the type namespaces', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { XMC, type experimental_Sites, type Agent } from '@sitecore-marketplace-sdk/xmc';
      import type { experimental_Skills } from '@sitecore-marketplace-sdk/ai';
      import { AI } from '@sitecore-marketplace-sdk/ai';

      export const start = () => ClientSDK.init({ target: window.parent, modules: [XMC, AI] });
      export const name = (site: experimental_Sites.Site) => site.name;
      export type Fields = Agent.FieldModel[];
      export type Review = experimental_Skills.GenerateBrandReviewModelRequest;
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import type { Sites, Agent, Skills } from '@sitecore-marketplace-sdk/api';

      export const start = () => ClientSDK.init({ target: window.parent });
      export const name = (site: Sites.Site) => site.name;
      export type Fields = Agent.FieldModel[];
      export type Review = Skills.GenerateBrandReviewModelRequest;
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('flags the exports it has no counterpart of, and a namespace import', () => {
    const input = code`
      import * as everything from '@sitecore-marketplace-sdk/xmc';
      import {
        experimental_createXMCClient,
        type experimental_XMC,
        type SitesApi,
        type Xmapp,
        type QueryMap,
      } from '@sitecore-marketplace-sdk/xmc';

      export const make = (): Promise<experimental_XMC> => experimental_createXMCClient({ getAccessToken: async () => '' });
      export type Used = [SitesApi, Xmapp.Site, QueryMap, typeof everything];
    `;
    expect(migrateOne(input)).toBe(code`
      // TODO(v1): The xmc and ai packages are replaced by @sitecore-marketplace-sdk/api. Import the names this file uses from it.
      import * as everything from '@sitecore-marketplace-sdk/xmc';
      // TODO(v1): experimental_XMC is not in @sitecore-marketplace-sdk/api. Use APIClient, the type of the client createAPIServerClient() returns.
      // TODO(v1): SitesApi is not in @sitecore-marketplace-sdk/api. Use SitesClient.
      // TODO(v1): Xmapp is not in @sitecore-marketplace-sdk/api. The xmapp API is removed in 1.0. Its types are in Sites and Pages, under the same names.
      // TODO(v1): QueryMap is not in @sitecore-marketplace-sdk/api. Import it from @sitecore-marketplace-sdk/client. It no longer has the xmc.* and ai.* keys.
      import type { experimental_XMC, SitesApi, Xmapp, QueryMap } from '@sitecore-marketplace-sdk/api';
      import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

      export const make = (): Promise<experimental_XMC> => createAPIServerClient({ getAccessToken: async () => '' });
      export type Used = [SitesApi, Xmapp.Site, QueryMap, typeof everything];
    `);
  });
});

describe('the modules option', () => {
  it('creates the API client after init when the same function calls an API', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { XMC } from '@sitecore-marketplace-sdk/xmc';

      export async function start(sitecoreContextId: string) {
        const client = await ClientSDK.init({
          target: window.parent,
          modules: [XMC],
        });
        try {
          const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return sites.data?.data ?? [];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function start(sitecoreContextId: string) {
        const client = await ClientSDK.init({
          target: window.parent,
        });
        const api = createAPIClient(client);
        try {
          const sites = await api.sites.listSites({ query: { sitecoreContextId } });
          return sites ?? [];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('flags a module of the app, which 1.0 has no option for, and XMC where it is used for something else', () => {
    const input = code`
      import { ClientSDK, type SDKModule } from '@sitecore-marketplace-sdk/client';
      import { XMC } from '@sitecore-marketplace-sdk/xmc';

      declare const custom: SDKModule;
      const all = [XMC];
      export const start = () => ClientSDK.init({ modules: [XMC, custom] });
      export const count = all.length;
    `;
    expect(migrateOne(input)).toBe(code`
      // TODO(v1): SDKModule is removed in 1.0. ClientSDK.init() has no modules option: @sitecore-marketplace-sdk/api replaces the xmc and ai modules, and a module of the app sends its requests with client.fetch().
      import { ClientSDK, type SDKModule } from '@sitecore-marketplace-sdk/client';

      declare const custom: SDKModule;
      // TODO(v1): XMC is removed in 1.0. Create the API client from the client instead: createAPIClient(client) from @sitecore-marketplace-sdk/api.
      const all = [XMC];
      // TODO(v1): ClientSDK.init() has no modules option in 1.0. A module of the app sends its requests with client.fetch() instead.
      export const start = () => ClientSDK.init({ modules: [custom] });
      export const count = all.length;
    `);
  });
});

describe('API calls', () => {
  it('calls the method of the API client where the code used a key, and reads the value where it read .data.data', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, siteId: string, show: (value: unknown) => void) {
        try {
          const sites = await client.query('xmc.sites.listSites');
          const { data } = await client.query('xmc.sites.retrieveSite', { params: { path: { siteId } } });
          const page = (await client.query('xmc.pages.retrievePage', { params: { path: { pageId: '1' }, query: { site: 's', language: 'en' } } })).data!.data;
          show([sites.data?.data?.length, data?.data?.name, page]);
          await client.query('xmc.sites.listLanguages').then((res) => show(res.data?.data));
        } catch (error) {
          show(error);
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function load(client: ClientSDK, siteId: string, show: (value: unknown) => void) {
        try {
          const sites = await createAPIClient(client).sites.listSites();
          const data = await createAPIClient(client).sites.retrieveSite({ path: { siteId } });
          const page = (await createAPIClient(client).pages.retrievePage({ path: { pageId: '1' }, query: { site: 's', language: 'en' } }));
          show([sites?.length, data?.name, page]);
          await createAPIClient(client).sites.listLanguages().then((res) => show(res));
        } catch (error) {
          show(error);
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('reads one .data less of a mutation, and calls preview and live on the content API', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function run(client: ClientSDK, brandkitId: string, sitecoreContextId: string) {
        try {
          const review = await client.mutate('ai.skills.generateBrandReview', { params: { body: { brandkitId, input: {} } } });
          const preview = await client.mutate('xmc.preview.graphql', {
            params: {
              query: { sitecoreContextId },
              body: { query: '{ site { siteInfoCollection { name } } }' },
            },
          });
          const live = await client.mutate('xmc.live.graphql', { params: { body: { query: '{ __typename }' } } });
          return [review.data, preview.data?.data, live.data?.errors];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function run(client: ClientSDK, brandkitId: string, sitecoreContextId: string) {
        try {
          const review = await createAPIClient(client).skills.generateBrandReview({ body: { brandkitId, input: {} } });
          const preview = await createAPIClient(client).content.graphql({
            query: { sitecoreContextId },
            body: { query: '{ site { siteInfoCollection { name } } }' },
          });
          const live = await createAPIClient(client).content.graphql({ body: { query: '{ __typename }' } });
          return [review, preview?.data, live?.errors];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('flags what else the code reads of the result, a result that goes on as it is, and a call nothing catches', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, siteId: string, show: (value: unknown) => void) {
        const res = await client.query('xmc.sites.listSites');
        if (res.isError || res.data?.error) return show(res.data?.error);
        show(res.data?.data);
        await client.mutate('xmc.sites.deleteSite', { params: { path: { siteId } } });
        return client.query('xmc.sites.retrieveSite', { params: { path: { siteId } } });
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function load(client: ClientSDK, siteId: string, show: (value: unknown) => void) {
        ${QUERY_RESULT}
        ${UNGUARDED}
        const res = await createAPIClient(client).sites.listSites();
        if (res.isError || res.data?.error) return show(res.data?.error);
        show(res);
        ${UNGUARDED}
        await createAPIClient(client).sites.deleteSite({ path: { siteId } });
        ${QUERY_PASSED_ON}
        return createAPIClient(client).sites.retrieveSite({ path: { siteId } });
      }
    `);
  });

  it('flags the calls it can not rewrite, and an xmapp call with the operation that replaces it', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK | undefined, options: any, untyped: any) {
        try {
          await client?.query('xmc.sites.listSites');
          await client!.query('xmc.sites.listSites', { params: {}, onSuccess: console.log });
          await client!.query('xmc.sites.listSites', { params: {}, subscribe: false });
          await client!.mutate('xmc.sites.createSite', options);
          await untyped.query('xmc.xmapp.getLivePageState', { params: { path: { pageId: '1' } } });
          await untyped.mutate('xmc.xmapp.aggregatePageData', { params: { body: [] } });
          await untyped.query('xmc.unknown.operation');
        } catch {
          return undefined;
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK | undefined, options: any, untyped: any) {
        try {
          // TODO(v1): The client may be missing here, so this call is not rewritten. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
          await client?.query('xmc.sites.listSites');
          // TODO(v1): API methods take the params of 0.x and no other option. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
          await client!.query('xmc.sites.listSites', { params: {}, onSuccess: console.log });
          // TODO(v1): API methods take the params of 0.x and no other option. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
          await client!.query('xmc.sites.listSites', { params: {}, subscribe: false });
          // TODO(v1): The options of this call are not written out, so this call is not rewritten. Rewrite it as createAPIClient(client).sites.createSite(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.
          await client!.mutate('xmc.sites.createSite', options);
          // TODO(v1): The xmapp API is removed in 1.0. Use pages.getLivePageState of the API client, the same operation at the same URL: createAPIClient(client).pages.getLivePageState(params) resolves with what 0.x had in .data.data.
          await untyped.query('xmc.xmapp.getLivePageState', { params: { path: { pageId: '1' } } });
          // TODO(v1): The xmapp API is removed in 1.0. Use sites.aggregatePageData of the API client, the same operation at the same URL: createAPIClient(client).sites.aggregatePageData(params) resolves with what 0.x had in .data.
          await untyped.mutate('xmc.xmapp.aggregatePageData', { params: { body: [] } });
          // TODO(v1): 'xmc.unknown.operation' has no method in @sitecore-marketplace-sdk/api.
          await untyped.query('xmc.unknown.operation');
        } catch {
          return undefined;
        }
      }
    `);
  });

  it('leaves a query() of another object, and the host keys, to the other rules', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      const store = { query: (key: string, _options?: unknown) => Promise.resolve({ data: { data: key } }) };

      export async function load(client: ClientSDK) {
        try {
          const app = await client.query('application.context');
          return [app.data?.id, (await store.query('xmc.sites.listSites')).data.data];
        } catch {
          return [];
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      const store = { query: (key: string, _options?: unknown) => Promise.resolve({ data: { data: key } }) };

      export async function load(client: ClientSDK) {
        try {
          const app = await client.query('application.context');
          return [app?.id, (await store.query('xmc.sites.listSites')).data.data];
        } catch {
          return [];
        }
      }
    `);
  });
});

describe('the server client', () => {
  it('is created without await, and its calls resolve with what 0.x had in .data', () => {
    const input = code`
      import { experimental_createXMCClient, type experimental_Sites } from '@sitecore-marketplace-sdk/xmc';

      export async function siteNames(getAccessToken: () => Promise<string>, sitecoreContextId: string) {
        const xmc = await experimental_createXMCClient({ getAccessToken });
        try {
          const { data } = await xmc.sites.listSites({ query: { sitecoreContextId } });
          const page = await xmc.preview.graphql({ body: { query: '{ __typename }' } });
          return [(data ?? []).map((site: experimental_Sites.Site) => site.name), page.data?.data];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { Sites } from '@sitecore-marketplace-sdk/api';
      import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

      export async function siteNames(getAccessToken: () => Promise<string>, sitecoreContextId: string) {
        const xmc = createAPIServerClient({ getAccessToken });
        try {
          const data = await xmc.sites.listSites({ query: { sitecoreContextId } });
          const page = await xmc.content.graphql({ body: { query: '{ __typename }' } });
          return [(data ?? []).map((site: Sites.Site) => site.name), page?.data];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('flags the error of the envelope, a factory with then(), and EDGE_PLATFORM_PROXY_URL', () => {
    const input = code`
      import { experimental_createAIClient } from '@sitecore-marketplace-sdk/ai';

      export async function review(getAccessToken: () => Promise<string>, brandkitId: string) {
        const ai = await experimental_createAIClient({ getAccessToken, timeout: 60_000 });
        const { data, error } = await ai.skills.generateBrandReview({ body: { brandkitId, input: {} } });
        if (error) throw error;
        return data;
      }

      export const later = experimental_createAIClient({ getAccessToken: async () => '' }).then((ai) => ai.skills);
      export const proxy = (globalThis as any).process.env.EDGE_PLATFORM_PROXY_URL;
    `;
    expect(migrateOne(input)).toBe(code`
      import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

      export async function review(getAccessToken: () => Promise<string>, brandkitId: string) {
        const ai = createAPIServerClient({ getAccessToken, timeout: 60_000 });
        ${SERVER_RESULT}
        ${UNGUARDED}
        const { data, error } = await ai.skills.generateBrandReview({ body: { brandkitId, input: {} } });
        if (error) throw error;
        return data;
      }

      // TODO(v1): createAPIServerClient() returns the client itself, not a promise. Remove what is chained to it.
      export const later = createAPIServerClient({ getAccessToken: async () => '' }).then((ai) => ai.skills);
      // TODO(v1): The API package no longer reads EDGE_PLATFORM_PROXY_URL. Pass the URL to createAPIServerClient({ baseUrl }).
      export const proxy = (globalThis as any).process.env.EDGE_PLATFORM_PROXY_URL;
    `);
  });

  it('is found in the file that imports it from the file that creates it', () => {
    const { output, todos } = migrate({
      'lib/xmc.ts': code`
        import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

        export const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
      `,
      'route.ts': code`
        import { xmc } from './lib/xmc';

        export async function GET() {
          const res = await xmc.live.graphql({ body: { query: '{ __typename }' } });
          return Response.json(res.data);
        }
      `,
    });
    expect(output['lib/xmc.ts']).toBe(code`
      import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

      export const xmc = createAPIServerClient({ getAccessToken: async () => 'token' });
    `);
    expect(output['route.ts']).toBe(code`
      import { xmc } from './lib/xmc';

      export async function GET() {
        ${UNGUARDED}
        const res = await xmc.content.graphql({ body: { query: '{ __typename }' } });
        return Response.json(res);
      }
    `);
    expect(todos).toEqual({ 'lib/xmc.ts': 0, 'route.ts': 1 });
  });
});
