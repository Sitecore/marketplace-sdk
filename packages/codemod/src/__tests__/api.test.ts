import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  APP_ROOT,
  code,
  errors1x,
  javaScriptErrors,
  migrate,
  migrateOne,
  nodeSyntaxErrors,
  project0x,
} from './harness.js';
import { runV1, transformSourceFiles } from '../v1.js';

const UNGUARDED =
  '// TODO(v1): An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.';
const QUERY_RESULT =
  '// TODO(v1): This API call now resolves with what 0.x had in .data.data, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (.isError, .isSuccess, .data.error) with try/catch, and pass raw: true for the response.';
const SERVER_RESULT =
  '// TODO(v1): This API call now resolves with what 0.x had in .data, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (.error) with try/catch, and pass raw: true for the response.';
const QUERY_PASSED_ON =
  '// TODO(v1): This now resolves with what 0.x had in .data.data, and rejects with an APIError when the API answers with an HTTP error status. Check the code that uses it.';
const SERVER_CALLS =
  'resolve with what 0.x had in .data, reject with an APIError when the API answers with an HTTP error status, and preview and live are content';
const FACTORY_KEPT = `// TODO(v1): The codemod rewrites a server client only where it goes into a variable of this file that is not exported and is used for nothing but calls such as xmc.sites.listSites(…). This one is used otherwise, or outside this file, so it is left as it is: rewrite it, and the code that uses the client, by hand. In 1.0, createAPIServerClient(options) from @sitecore-marketplace-sdk/api/server returns the client itself, without await. Its calls ${SERVER_CALLS}.`;
const CLIENT_ELSEWHERE = `// TODO(v1): This call of a 0.x server client is not rewritten: the client is created elsewhere, in another file or by code the codemod leaves with a TODO. Rewrite the call by hand once the code that creates the client is migrated. In 1.0 the calls ${SERVER_CALLS}.`;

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
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      ${FACTORY_KEPT}
      export const make = (): Promise<experimental_XMC> => experimental_createXMCClient({ getAccessToken: async () => '' });
      export type Used = [SitesApi, Xmapp.Site, QueryMap, typeof everything];
    `);
  });

  it('moves a named re-export under the name it gives, and flags export *', () => {
    const input = code`
      export * from '@sitecore-marketplace-sdk/xmc';
      export type { experimental_Sites, experimental_XMC } from '@sitecore-marketplace-sdk/xmc';
      export { experimental_createXMCClient as createXmc, type Pages } from '@sitecore-marketplace-sdk/xmc';
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      // TODO(v1): @sitecore-marketplace-sdk/api replaces the xmc and ai packages. Export from it the names this file passes on: the type namespaces without experimental_ (Sites, Pages, …), and createAPIServerClient from @sitecore-marketplace-sdk/api/server.
      export * from '@sitecore-marketplace-sdk/xmc';
      // TODO(v1): experimental_XMC is not in @sitecore-marketplace-sdk/api. Use APIClient, the type of the client createAPIServerClient() returns.
      export type { Sites as experimental_Sites, experimental_XMC } from '@sitecore-marketplace-sdk/api';
      // TODO(v1): createAPIServerClient() returns the client itself, not a promise. Its calls ${SERVER_CALLS}. Check the code that imports it from here.
      export { createAPIServerClient as createXmc } from '@sitecore-marketplace-sdk/api/server';
      export { type Pages } from '@sitecore-marketplace-sdk/api';
    `);
    // What is left is what the TODOs are about.
    expect(errors1x({ 'app.ts': output })).toEqual([
      "app.ts(2): Cannot find module '@sitecore-marketplace-sdk/xmc' or its corresponding type declarations.",
      `app.ts(4): Module '"@sitecore-marketplace-sdk/api"' has no exported member 'experimental_XMC'.`,
    ]);
  });

  it("adds the import of a file without one below its directives, which must come first: 'use client'", () => {
    const input = code`
      'use client';

      export async function list(client, sitecoreContextId) {
        try {
          const res = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return res.data?.data ?? [];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input, 'app.js');
    expect(output).toBe(code`
      'use client';

      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function list(client, sitecoreContextId) {
        try {
          const res = await createAPIClient(client).sites.listSites({ query: { sitecoreContextId } });
          return res ?? [];
        } catch {
          return [];
        }
      }
    `);
    expect(nodeSyntaxErrors(output)).toEqual([]);
  });

  it('keeps the 0.x name of a namespace whose 1.0 name the file already declares', () => {
    const input = code`
      import type { experimental_Pages, experimental_Sites } from '@sitecore-marketplace-sdk/xmc';

      export function Pages(page: experimental_Pages.Page) {
        return page.id;
      }
      export const siteName = (site: experimental_Sites.Site) => site.name;
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { Pages as experimental_Pages, Sites } from '@sitecore-marketplace-sdk/api';

      export function Pages(page: experimental_Pages.Page) {
        return page.id;
      }
      export const siteName = (site: Sites.Site) => site.name;
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });
});

describe('a name the rewritten code needs that the file already has', () => {
  const OWN_TS =
    'function createAPIClient(baseUrl: string) { return { get: (path: string) => fetch(baseUrl + path) }; }';
  const OWN_JS =
    'function createAPIClient(baseUrl) { return { get: (path) => fetch(baseUrl + path) }; }';
  const http = { 'http.ts': `export ${OWN_TS}\n`, 'http.js': `export ${OWN_JS}\n` };
  /** A file with the app's own createAPIClient, and a call of the API. */
  const browser = (typed: boolean, own: string) =>
    [
      ...(typed ? ["import type { ClientSDK } from '@sitecore-marketplace-sdk/client';"] : []),
      own,
      '',
      `export async function list(client${typed ? ': ClientSDK' : ''}, sitecoreContextId${typed ? ': string' : ''}) {`,
      "  const backend = createAPIClient('/api');",
      '  try {',
      "    const res = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });",
      '    return [res.data?.data, backend];',
      '  } catch {',
      '    return [];',
      '  }',
      '}',
      '',
    ].join('\n');

  it('imports createAPIClient under a name of its own where the file declares another', () => {
    const output = migrateOne(browser(true, OWN_TS));
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient as createSitecoreAPIClient } from '@sitecore-marketplace-sdk/api';
      ${OWN_TS}

      export async function list(client: ClientSDK, sitecoreContextId: string) {
        const backend = createAPIClient('/api');
        try {
          const res = await createSitecoreAPIClient(client).sites.listSites({ query: { sitecoreContextId } });
          return [res, backend];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it.each([
    ['TypeScript', 'declares', 'app.ts', OWN_TS],
    ['TypeScript', 'imports', 'app.ts', "import { createAPIClient } from './http';"],
    ['JavaScript', 'declares', 'app.js', OWN_JS],
    ['JavaScript', 'imports', 'app.js', "import { createAPIClient } from './http.js';"],
  ])('gives output that compiles: %s that %s another createAPIClient', (language, _, name, own) => {
    const typed = language === 'TypeScript';
    const { output } = migrate({ [name]: browser(typed, own), ...http });
    expect(output[name]).toContain(
      "import { createAPIClient as createSitecoreAPIClient } from '@sitecore-marketplace-sdk/api';",
    );
    expect(output[name]).toContain(own);
    expect(output[name]).toContain(
      'const res = await createSitecoreAPIClient(client).sites.listSites({ query: { sitecoreContextId } });',
    );
    if (typed) expect(errors1x({ [name]: output[name], 'http.ts': http['http.ts'] })).toEqual([]);
    else
      expect([...javaScriptErrors(name, output[name]), ...nodeSyntaxErrors(output[name])]).toEqual(
        [],
      );
    expect(migrate({ [name]: output[name], ...http }).output[name]).toBe(output[name]);
  });

  it('calls createAPIClient by the name the file imports it under, and numbers its own name when that is taken too', () => {
    const imported = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient as sitecore } from '@sitecore-marketplace-sdk/api';

      export const list = (client: ClientSDK) => client.query('xmc.sites.listSites');
      export const make = sitecore;
    `;
    expect(migrateOne(imported)).toContain(
      'export const list = (client: ClientSDK) => sitecore(client).sites.listSites();',
    );
    const taken = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient, createSitecoreAPIClient } from './http';

      export const list = (client: ClientSDK) => client.query('xmc.sites.listSites');
      export const own = [createAPIClient, createSitecoreAPIClient];
    `;
    const output = migrateOne(taken);
    expect(output).toContain(
      "import { createAPIClient as createSitecoreAPIClient2 } from '@sitecore-marketplace-sdk/api';",
    );
    expect(output).toContain('createSitecoreAPIClient2(client).sites.listSites()');
  });

  it.each([
    ['TypeScript', 'app.ts'],
    ['JavaScript', 'app.js'],
  ])(
    'names the API client after init sitecoreAPI where the file has an api: %s',
    (language, name) => {
      const typed = language === 'TypeScript';
      // A parameter is in the scope of the function body: a const api there is declared twice.
      const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { XMC } from '@sitecore-marketplace-sdk/xmc';

      export async function start(api${typed ? ': unknown' : ''}, sitecoreContextId${typed ? ': string' : ''}) {
        const client = await ClientSDK.init({ target: window.parent, modules: [XMC] });
        try {
          const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return sites.data?.data ?? [];
        } catch {
          return [];
        }
      }
    `;
      const output = migrateOne(input, name);
      expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function start(api${typed ? ': unknown' : ''}, sitecoreContextId${typed ? ': string' : ''}) {
        const client = await ClientSDK.init({ target: window.parent });
        const sitecoreAPI = createAPIClient(client);
        try {
          const sites = await sitecoreAPI.sites.listSites({ query: { sitecoreContextId } });
          return sites ?? [];
        } catch {
          return [];
        }
      }
    `);
      if (typed) expect(errors1x({ [name]: output })).toEqual([]);
      else expect(nodeSyntaxErrors(output)).toEqual([]);
    },
  );

  it.each([
    [
      'TypeScript',
      'declares',
      'app.ts',
      'const createAPIServerClient = (url: string) => ({ url });',
    ],
    ['JavaScript', 'imports', 'app.js', "import { createAPIServerClient } from './own.js';"],
  ])(
    'imports createAPIServerClient under the 0.x name: %s that %s another createAPIServerClient',
    (language, _, name, own) => {
      const typed = language === 'TypeScript';
      const input = code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';
      ${own}

      export async function langs(getAccessToken${typed ? ': () => Promise<string>' : ''}, sitecoreContextId${typed ? ': string' : ''}) {
        const mine = createAPIServerClient('/x');
        const xmc = await experimental_createXMCClient({ getAccessToken });
        try {
          const { data } = await xmc.sites.listLanguages({ query: { sitecoreContextId } });
          return [data, mine];
        } catch {
          return [];
        }
      }
    `;
      const own1 = { 'own.js': 'export const createAPIServerClient = (url) => ({ url });\n' };
      const { output } = migrate({ [name]: input, ...own1 });
      expect(output[name]).toBe(code`
      import { createAPIServerClient as experimental_createXMCClient } from '@sitecore-marketplace-sdk/api/server';
      ${own}

      export async function langs(getAccessToken${typed ? ': () => Promise<string>' : ''}, sitecoreContextId${typed ? ': string' : ''}) {
        const mine = createAPIServerClient('/x');
        const xmc = experimental_createXMCClient({ getAccessToken });
        try {
          const data = await xmc.sites.listLanguages({ query: { sitecoreContextId } });
          return [data, mine];
        } catch {
          return [];
        }
      }
    `);
      if (typed) expect(errors1x({ [name]: output[name] })).toEqual([]);
      else expect(nodeSyntaxErrors(output[name])).toEqual([]);
    },
  );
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
          client?.query('xmc.sites.listSites').then(console.log);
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
          client?.query('xmc.sites.listSites').then(console.log);
          // TODO(v1): API methods take the params of 0.x and timeoutMs, and no other option. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
          await client!.query('xmc.sites.listSites', { params: {}, onSuccess: console.log });
          // TODO(v1): API methods take the params of 0.x and timeoutMs, and no other option. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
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

  it('rewrites a call whose params read the result of another call', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function firstSite(client: ClientSDK, sitecoreContextId: string) {
        try {
          const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          const site = await client.query('xmc.sites.retrieveSite', {
            params: { path: { siteId: sites.data!.data![0].id! }, query: { sitecoreContextId } },
          });
          return site.data?.data;
        } catch {
          return undefined;
        }
      }

      export function firstSiteLater(client: ClientSDK, sitecoreContextId: string) {
        return client
          .query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })
          .then((res) => client.query('xmc.sites.retrieveSite', { params: { path: { siteId: res.data?.data?.[0]?.id ?? '' }, query: { sitecoreContextId } } }))
          .catch(() => undefined);
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function firstSite(client: ClientSDK, sitecoreContextId: string) {
        try {
          const sites = await createAPIClient(client).sites.listSites({ query: { sitecoreContextId } });
          const site = await createAPIClient(client).sites.retrieveSite({ path: { siteId: sites![0].id! }, query: { sitecoreContextId } });
          return site;
        } catch {
          return undefined;
        }
      }

      export function firstSiteLater(client: ClientSDK, sitecoreContextId: string) {
        ${QUERY_PASSED_ON}
        return createAPIClient(client).sites.listSites({ query: { sitecoreContextId } })
          .then((res) => createAPIClient(client).sites.retrieveSite({ path: { siteId: res?.[0]?.id ?? '' }, query: { sitecoreContextId } }))
          .catch(() => undefined);
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  describe('a call in the params of another call: the TODOs of the inner call go above the statement', () => {
    const shapes: Record<string, string[]> = {
      'the params read the result of a call before': [
        "const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });",
        "const site = await client.query('xmc.sites.retrieveSite', {",
        '  params: { path: { siteId: sites.data!.data![0].id! }, query: { sitecoreContextId } },',
        '});',
        'return site.data?.data;',
      ],
      'the inner call is on a line of its own, and its result is read': [
        "const site = await client.query('xmc.sites.retrieveSite', {",
        '  params: {',
        "    path: { siteId: (await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })).data?.data?.[0]?.id ?? '' },",
        '    query: { sitecoreContextId },',
        '  },',
        '});',
        'return site.data?.data;',
      ],
      'the inner call is on a line of its own, and its result is passed on': [
        "const site = await client.query('xmc.sites.retrieveSite', {",
        '  params: {',
        "    path: { siteId: pick(await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })) },",
        '    query: { sitecoreContextId },',
        '  },',
        '});',
        'return site.data?.data;',
      ],
      'the inner call is in a then() callback': [
        'return client',
        "  .query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })",
        '  .then((res) =>',
        "    client.query('xmc.sites.retrieveSite', {",
        '      params: {',
        "        path: { siteId: res.data?.data?.[0]?.id ?? '' },",
        '        query: { sitecoreContextId },',
        '      },',
        '    }),',
        '  );',
      ],
    };
    /** The lines in a function, in a try/catch or not. */
    const app = (lines: string[], caught: boolean) =>
      [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'declare function pick(value: unknown): string;',
        '',
        'export async function firstSite(client: ClientSDK, sitecoreContextId: string) {',
        ...(caught
          ? [
              '  try {',
              ...lines.map((line) => `    ${line}`),
              '  } catch {',
              '    return undefined;',
              '  }',
            ]
          : lines.map((line) => `  ${line}`)),
        '}',
        '',
      ].join('\n');

    it.each(
      Object.entries(shapes).flatMap(([name, lines]) => [
        [name, '', lines, false] as const,
        [name, ', in a try/catch', lines, true] as const,
      ]),
    )('is migrated where %s%s, and the output compiles', (_, __, lines, caught) => {
      const project = project0x({ 'app.ts': app(lines, caught) });
      const notMigrated = new Map();
      transformSourceFiles(project.getSourceFiles(), undefined, notMigrated);
      const output = project.getSourceFileOrThrow(`${APP_ROOT}/app.ts`).getFullText();
      expect(notMigrated.size).toBe(0);
      expect(output).not.toContain('client.query(');
      expect(errors1x({ 'app.ts': output })).toEqual([]);
      expect(migrateOne(output)).toBe(output);
    });

    it('merges the TODOs of the inner call with those of the statement', () => {
      const lines = shapes['the inner call is on a line of its own, and its result is passed on'];
      expect(migrateOne(app(lines, false))).toBe(code`
        import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
        import { createAPIClient } from '@sitecore-marketplace-sdk/api';

        declare function pick(value: unknown): string;

        export async function firstSite(client: ClientSDK, sitecoreContextId: string) {
          ${QUERY_PASSED_ON}
          ${UNGUARDED}
          const site = await createAPIClient(client).sites.retrieveSite({
            path: { siteId: pick(await createAPIClient(client).sites.listSites({ query: { sitecoreContextId } })) },
            query: { sitecoreContextId },
          });
          return site;
        }
      `);
      expect(migrateOne(app(lines, true))).toBe(code`
        import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
        import { createAPIClient } from '@sitecore-marketplace-sdk/api';

        declare function pick(value: unknown): string;

        export async function firstSite(client: ClientSDK, sitecoreContextId: string) {
          try {
            ${QUERY_PASSED_ON}
            const site = await createAPIClient(client).sites.retrieveSite({
              path: { siteId: pick(await createAPIClient(client).sites.listSites({ query: { sitecoreContextId } })) },
              query: { sitecoreContextId },
            });
            return site;
          } catch {
            return undefined;
          }
        }
      `);
    });

    it('keeps the TODO above the statement on a later run, for an inner call it still does not rewrite', () => {
      // The inner call is only flagged: its client may be missing.
      const input = app(
        [
          "const site = await client.query('xmc.sites.retrieveSite', {",
          '  params: {',
          "    path: { siteId: pick(await ctx?.client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })) },",
          '    query: { sitecoreContextId },',
          '  },',
          '});',
          'return site.data?.data;',
        ],
        true,
      ).replace('client: ClientSDK,', 'client: ClientSDK, ctx: { client: ClientSDK } | undefined,');
      const output = migrateOne(input);
      expect(output).toContain(
        '    // TODO(v1): The client may be missing here, so this call is not rewritten. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.\n    const site = await createAPIClient(client).sites.retrieveSite({',
      );
      expect(migrateOne(output)).toBe(output);
    });

    it('leaves the file as it was where the line the TODO would go above starts in a template', () => {
      const input = app(
        [
          'return `Site:',
          "${(await client.query('xmc.sites.retrieveSite', {",
          '  params: {',
          "    path: { siteId: (await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } })).data?.data?.[0]?.id ?? '' },",
          '  },',
          '})).data?.data?.name}`;',
        ],
        false,
      );
      const project = project0x({ 'app.ts': input });
      const notMigrated = new Map();
      transformSourceFiles(project.getSourceFiles(), undefined, notMigrated);
      expect(project.getSourceFileOrThrow(`${APP_ROOT}/app.ts`).getFullText()).toBe(input);
      expect([...notMigrated.values()]).toEqual([
        "api transform failed: a TODO can't go above line 7",
      ]);
    });

    it('puts the TODO above the code around JSX, not in its text', () => {
      const input = [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'export function Toolbar({ client, siteId }: { client: ClientSDK; siteId: string }) {',
        '  return (',
        '    <div>',
        "      <button onClick={async () => { await client.mutate('xmc.sites.deleteSite', { params: { path: { siteId } } }); }}>Delete</button>",
        '    </div>',
        '  );',
        '}',
        '',
      ].join('\n');
      const output = migrateOne(input, 'app.tsx');
      expect(output).toBe(
        [
          "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
          "import { createAPIClient } from '@sitecore-marketplace-sdk/api';",
          '',
          'export function Toolbar({ client, siteId }: { client: ClientSDK; siteId: string }) {',
          '  // TODO(v1): An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.',
          '  return (',
          '    <div>',
          '      <button onClick={async () => { await createAPIClient(client).sites.deleteSite({ path: { siteId } }); }}>Delete</button>',
          '    </div>',
          '  );',
          '}',
          '',
        ].join('\n'),
      );
      expect(migrateOne(output, 'app.tsx')).toBe(output);
    });

    it('puts the TODO above the code around a template, not in its text', () => {
      const input = [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'export async function html(client: ClientSDK, ids: string[]) {',
        '  return `<ul>',
        "  ${(await Promise.all(ids.map(async (id) => { const r = await client.query('xmc.sites.retrieveSite', { params: { path: { siteId: id } } }); return r.data?.data?.name; }))).join('')}",
        '</ul>`;',
        '}',
        '',
      ].join('\n');
      const output = migrateOne(input);
      expect(output).toContain(
        '  // TODO(v1): An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.\n  return `<ul>\n',
      );
      expect(output).toContain(
        'const r = await createAPIClient(client).sites.retrieveSite({ path: { siteId: id } }); return r?.name;',
      );
      expect(output.split('\n').filter((line) => line.includes('TODO(v1)'))).toHaveLength(1);
      expect(migrateOne(output)).toBe(output);
    });

    it('puts the TODO above the code around JSX, also for a child expression at the start of its line', () => {
      const input = [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'export function B({ client, ids }: { client: ClientSDK; ids: string[] }) {',
        '  return (',
        '    <pre>',
        "{ids.map((id) => { void client.query('xmc.sites.retrieveSite', { params: { path: { siteId: id } } }); return id; })}",
        '    </pre>',
        '  );',
        '}',
        '',
      ].join('\n');
      const output = migrateOne(input, 'app.tsx');
      const lines = output.split('\n');
      expect(lines[lines.indexOf('  return (') - 1]).toMatch(/^ {2}\/\/ TODO\(v1\): /);
      expect(lines[lines.indexOf('    <pre>') + 1]).toMatch(/^\{ids\.map/);
      expect(migrateOne(output, 'app.tsx')).toBe(output);
    });

    it('puts a moved TODO between the attributes of an element, where it is a comment', () => {
      const input = [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'declare function SiteList(props: { sitesPromise: unknown; title: string }): null;',
        '',
        'export function A({ client }: { client: ClientSDK }) {',
        '  return (',
        '    <section>',
        '      <SiteList',
        "        sitesPromise={client.query('xmc.sites.listSites', {",
        '          params: { query: { sitecoreContextId: process.env.EDGE_PLATFORM_PROXY_URL } },',
        '        })}',
        '        title="Sites"',
        '      />',
        '    </section>',
        '  );',
        '}',
        '',
      ].join('\n');
      const project = project0x({ 'app.tsx': input });
      const notMigrated = new Map();
      transformSourceFiles(project.getSourceFiles(), undefined, notMigrated);
      const output = project.getSourceFileOrThrow(`${APP_ROOT}/app.tsx`).getFullText();
      expect([...notMigrated.values()]).toEqual([]);
      expect(output).toContain('createAPIClient(client).sites.listSites(');
      const lines = output.split('\n');
      const at = lines.findIndex((line) => line.startsWith('        sitesPromise={'));
      expect(lines[at - 1]).toMatch(/^ {8}\/\/ TODO\(v1\): /);
      expect(migrateOne(output, 'app.tsx')).toBe(output);
    });

    it('leaves the file as it was where a moved TODO would land in JSX text', () => {
      const input = [
        "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
        '',
        'export async function Count({ client }: { client: ClientSDK }) {',
        '  return (',
        '    <p>',
        "      {(await client.query('xmc.sites.listSites', {",
        '        params: {',
        '          query: {',
        '            sitecoreContextId: process.env.EDGE_PLATFORM_PROXY_URL,',
        '          },',
        '        },',
        '      })).data?.data?.length}',
        '    </p>',
        '  );',
        '}',
        '',
      ].join('\n');
      const project = project0x({ 'app.tsx': input });
      const notMigrated = new Map();
      transformSourceFiles(project.getSourceFiles(), undefined, notMigrated);
      expect(project.getSourceFileOrThrow(`${APP_ROOT}/app.tsx`).getFullText()).toBe(input);
      expect([...notMigrated.values()]).toEqual([
        "api transform failed: a TODO can't go above line 6",
      ]);
    });
  });

  it('flags a call that is part of an optional chain on more than a name or a property', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function list(ctx: { client: ClientSDK } | undefined, sitecoreContextId: string) {
        try {
          const res = await ctx?.client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return res?.data?.data ?? [];
        } catch {
          return [];
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function list(ctx: { client: ClientSDK } | undefined, sitecoreContextId: string) {
        try {
          // TODO(v1): The client may be missing here, so this call is not rewritten. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
          const res = await ctx?.client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return res?.data?.data ?? [];
        } catch {
          return [];
        }
      }
    `);
  });

  it('keeps a comment at the end of the params out of the code that follows them', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function status(client: ClientSDK, transferId: string, sitecoreContextId: string) {
        try {
          const res = await client.query('xmc.contentTransfer.getContentTransferStatus', {
            params: {
              path: { transferId },
              query: { sitecoreContextId } // the context
            },
            timeoutMs: 300000,
          });
          const sites = await client.query('xmc.sites.listSites', {
            timeoutMs: 1000,
            params: {
              query: { sitecoreContextId }, // a comma, then a comment
            } });
          return [res.data?.data, sites.data?.data];
        } catch {
          return undefined;
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function status(client: ClientSDK, transferId: string, sitecoreContextId: string) {
        try {
          const res = await createAPIClient(client).contentTransfer.getContentTransferStatus({
            path: { transferId },
            query: { sitecoreContextId } // the context
            ,
            timeoutMs: 300000,
          });
          const sites = await createAPIClient(client).sites.listSites({
            timeoutMs: 1000,
            query: { sitecoreContextId } // a comma, then a comment
             });
          return [res, sites];
        } catch {
          return undefined;
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('copies params with a string or template that spans lines as they are: their indentation is part of the value', () => {
    const mutation = [
      '`mutation {',
      '  updateItem(input: { itemId: "${itemId}", fields: [{ name: "Code", value: """',
      '    const a = 1;',
      '      return a;',
      '  """ }] }) { item { name } }',
      '}`',
    ].join('\n');
    const query = ['`query {', '    item(path: "/sitecore") { name }', '}`'].join('\n');
    const input = [
      "import type { ClientSDK } from '@sitecore-marketplace-sdk/client';",
      '',
      'export async function save(client: ClientSDK, sitecoreContextId: string, itemId: string) {',
      '  try {',
      "    const res = await client.mutate('xmc.authoring.graphql', {",
      '      params: {',
      '        query: { sitecoreContextId },',
      '        body: {',
      `          query: ${mutation},`,
      '        },',
      '      },',
      '    });',
      '    return res.data;',
      '  } catch {',
      '    return undefined;',
      '  }',
      '}',
      '',
      'export async function save2(client: ClientSDK, sitecoreContextId: string) {',
      '  try {',
      "    const res = await client.mutate('xmc.authoring.graphql', {",
      '      params: {',
      '        query: { sitecoreContextId },',
      `        body: { query: ${query} },`,
      '      },',
      '      timeoutMs: 1000,',
      '    });',
      '    return res.data;',
      '  } catch {',
      '    return undefined;',
      '  }',
      '}',
      '',
    ].join('\n');
    const output = migrateOne(input);
    expect(output).not.toContain('client.mutate(');
    expect(output.split('createAPIClient(client).authoring.graphql({').length - 1).toBe(2);
    expect(output).toContain(`query: ${mutation},`);
    expect(output).toContain(`body: { query: ${query} },`);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
    expect(migrateOne(output)).toBe(output);
  });
});

describe('API calls as the demo and sample apps make them', () => {
  it('reads the key from its type: in a case of a switch on the key, the call is the method of that key', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      type Endpoint = 'xmc.agent.sitesGetSitesList' | 'xmc.agent.jobsGetJob';

      export async function send(client: ClientSDK, endpoint: Endpoint, sitecoreContextId: string) {
        try {
          switch (endpoint) {
            case 'xmc.agent.sitesGetSitesList': {
              const params = { query: { sitecoreContextId } };
              const result = await client.query(endpoint, { params });
              return result.data?.data;
            }
          }
        } catch {
          return undefined;
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      type Endpoint = 'xmc.agent.sitesGetSitesList' | 'xmc.agent.jobsGetJob';

      export async function send(client: ClientSDK, endpoint: Endpoint, sitecoreContextId: string) {
        try {
          switch (endpoint) {
            case 'xmc.agent.sitesGetSitesList': {
              const params = { query: { sitecoreContextId } };
              const result = await createAPIClient(client).agent.sitesGetSitesList(params);
              return result;
            }
          }
        } catch {
          return undefined;
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('flags a key whose type allows several API keys, as an API call', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      type Endpoint = 'xmc.agent.sitesGetSitesList' | 'xmc.agent.jobsGetJob';

      export async function send(client: ClientSDK, endpoint: Endpoint) {
        try {
          const result = await client.query(endpoint);
          return result.data?.data;
        } catch {
          return undefined;
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      type Endpoint = 'xmc.agent.sitesGetSitesList' | 'xmc.agent.jobsGetJob';

      export async function send(client: ClientSDK, endpoint: Endpoint) {
        try {
          // TODO(v1): The key of this call can be one of several API keys, so this call is not rewritten. In 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data: call the method of each key, such as createAPIClient(client).agent.jobsGetJob(params) for 'xmc.agent.jobsGetJob'.
          const result = await client.query(endpoint);
          return result.data?.data;
        } catch {
          return undefined;
        }
      }
    `);
  });

  it('calls the method only when there is a client, where the client may be missing', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function listSites(client: ClientSDK | null, sitecoreContextId: string) {
        try {
          const result = await client?.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          const site = (await client?.query('xmc.sites.retrieveSite', { params: { path: { siteId: '1' } } }))?.data?.data;
          await client?.mutate('xmc.sites.deleteSite', { params: { path: { siteId: '2' } } });
          return [result?.data?.data, site];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function listSites(client: ClientSDK | null, sitecoreContextId: string) {
        try {
          const result = client ? await createAPIClient(client).sites.listSites({ query: { sitecoreContextId } }) : undefined;
          const site = (client ? await createAPIClient(client).sites.retrieveSite({ path: { siteId: '1' } }) : undefined);
          if (client) await createAPIClient(client).sites.deleteSite({ path: { siteId: '2' } });
          return [result, site];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('passes timeoutMs to the method, next to the params', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function transfer(client: ClientSDK, transferId: string, sitecoreContextId: string) {
        try {
          const status = await client.query('xmc.contentTransfer.getContentTransferStatus', {
            params: { path: { transferId }, query: { sitecoreContextId } },
            timeoutMs: 300000,
          });
          const file = await client.query('xmc.contentTransfer.consumeFile', {
            params: {
              query: {
                sitecoreContextId,
                databaseName: 'master',
                fileName: 'items.raif',
              },
            },
            timeoutMs: 300000, // 5 minutes
          });
          const params = { query: { sitecoreContextId } };
          const sites = await client.query('xmc.sites.listSites', { params, timeoutMs: 1000 });
          return [status.data?.data, file.data?.data, sites.data?.data];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function transfer(client: ClientSDK, transferId: string, sitecoreContextId: string) {
        try {
          const status = await createAPIClient(client).contentTransfer.getContentTransferStatus({
            path: { transferId }, query: { sitecoreContextId },
            timeoutMs: 300000,
          });
          const file = await createAPIClient(client).contentTransfer.consumeFile({
            query: {
              sitecoreContextId,
              databaseName: 'master',
              fileName: 'items.raif',
            },
            timeoutMs: 300000, // 5 minutes
          });
          const params = { query: { sitecoreContextId } };
          const sites = await createAPIClient(client).sites.listSites({ ...params, timeoutMs: 1000 });
          return [status, file, sites];
        } catch {
          return [];
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('writes one note for a result that is read and passed on', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, show: (value: unknown) => void) {
        try {
          const result = await client.mutate('xmc.sites.createSite', { params: { body: { siteName: 's' } } });
          show(result);
          show(result.error);
        } catch (error) {
          show(error);
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
      import { createAPIClient } from '@sitecore-marketplace-sdk/api';

      export async function load(client: ClientSDK, show: (value: unknown) => void) {
        try {
          // TODO(v1): This API call now resolves with what 0.x had in .data, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (.error) with try/catch, and pass raw: true for the response.
          const result = await createAPIClient(client).sites.createSite({ body: { siteName: 's' } });
          show(result);
          show(result.error);
        } catch (error) {
          show(error);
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

  it('flags the error of the envelope, a factory with then(), which it leaves as it is, and EDGE_PLATFORM_PROXY_URL', () => {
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
      import { experimental_createAIClient } from '@sitecore-marketplace-sdk/ai';

      export async function review(getAccessToken: () => Promise<string>, brandkitId: string) {
        const ai = createAPIServerClient({ getAccessToken, timeout: 60_000 });
        ${SERVER_RESULT}
        ${UNGUARDED}
        const { data, error } = await ai.skills.generateBrandReview({ body: { brandkitId, input: {} } });
        if (error) throw error;
        return data;
      }

      ${FACTORY_KEPT}
      export const later = experimental_createAIClient({ getAccessToken: async () => '' }).then((ai) => ai.skills);
      // TODO(v1): The API package no longer reads EDGE_PLATFORM_PROXY_URL. Pass the URL to createAPIServerClient({ baseUrl }).
      export const proxy = (globalThis as any).process.env.EDGE_PLATFORM_PROXY_URL;
    `);
  });

  it('is rewritten where it goes into a variable of the file that is not exported, used only for calls of its APIs', () => {
    const input = code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });

      export async function siteNames(sitecoreContextId: string) {
        try {
          const { data } = await xmc.sites.listSites({ query: { sitecoreContextId } });
          return (data ?? []).map((site) => site.name);
        } catch {
          return [];
        }
      }

      export async function itemName() {
        try {
          const res = await xmc.live.graphql({ body: { query: '{ item(path: "/sitecore") { name } }' } });
          return res.data?.data;
        } catch {
          return undefined;
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

      const xmc = createAPIServerClient({ getAccessToken: async () => 'token' });

      export async function siteNames(sitecoreContextId: string) {
        try {
          const data = await xmc.sites.listSites({ query: { sitecoreContextId } });
          return (data ?? []).map((site) => site.name);
        } catch {
          return [];
        }
      }

      export async function itemName() {
        try {
          const res = await xmc.content.graphql({ body: { query: '{ item(path: "/sitecore") { name } }' } });
          return res?.data;
        } catch {
          return undefined;
        }
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
    expect(migrateOne(output)).toBe(output);
  });

  it('leaves a client that is exported, and flags its calls in the files that import it', () => {
    const files = {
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
    };
    const { output, todos } = migrate(files);
    expect(output['lib/xmc.ts']).toBe(code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      ${FACTORY_KEPT}
      export const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
    `);
    expect(output['route.ts']).toBe(code`
      import { xmc } from './lib/xmc';

      export async function GET() {
        ${CLIENT_ELSEWHERE}
        const res = await xmc.live.graphql({ body: { query: '{ __typename }' } });
        return Response.json(res.data);
      }
    `);
    expect(todos).toEqual({ 'lib/xmc.ts': 1, 'route.ts': 1 });
    expect(migrate(output).output).toEqual(output);
  });

  it('flags the calls of a client known by its 0.x type, and leaves them as they are', () => {
    const input = code`
      import type { experimental_XMC } from '@sitecore-marketplace-sdk/xmc';

      export async function languages(xmc: experimental_XMC, sitecoreContextId: string) {
        const res = await xmc.sites.listLanguages({ query: { sitecoreContextId } });
        return res.data;
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      // TODO(v1): experimental_XMC is not in @sitecore-marketplace-sdk/api. Use APIClient, the type of the client createAPIServerClient() returns.
      import type { experimental_XMC } from '@sitecore-marketplace-sdk/api';

      export async function languages(xmc: experimental_XMC, sitecoreContextId: string) {
        ${CLIENT_ELSEWHERE}
        const res = await xmc.sites.listLanguages({ query: { sitecoreContextId } });
        return res.data;
      }
    `);
    expect(migrateOne(output)).toBe(output);
  });

  it('leaves a factory whose client does not go into a variable of its own, and flags it', () => {
    const input = code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      export async function languages(getAccessToken: () => Promise<string>, sitecoreContextId: string) {
        const { sites, preview } = await experimental_createXMCClient({ getAccessToken });
        const res = await sites.listLanguages({ query: { sitecoreContextId } });
        const gql = await preview.graphql({ body: { query: '{ __typename }' } });
        if (res.error) return [];
        return [res.data, gql.data];
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      export async function languages(getAccessToken: () => Promise<string>, sitecoreContextId: string) {
        ${FACTORY_KEPT}
        const { sites, preview } = await experimental_createXMCClient({ getAccessToken });
        const res = await sites.listLanguages({ query: { sitecoreContextId } });
        const gql = await preview.graphql({ body: { query: '{ __typename }' } });
        if (res.error) return [];
        return [res.data, gql.data];
      }
    `);
    expect(migrateOne(output)).toBe(output);
  });

  describe('leaves a factory whose client goes into a variable that is exported or used for more than calls of its APIs, and flags it with its calls', () => {
    /** `text` with a TODO above the first line that has `before`, at the indentation of that line. */
    const withTodo = (text: string, before: string, todo: string) => {
      const lines = text.split('\n');
      const index = lines.findIndex((line) => line.includes(before));
      lines.splice(index, 0, /^\s*/.exec(lines[index])![0] + todo);
      return lines.join('\n');
    };
    const FACTORY = 'await experimental_createXMCClient(';
    /** A function that creates the client, with `body` after it, and `after` below the function. */
    const app = (typed: boolean, body: string, after = '') =>
      [
        "import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';",
        '',
        `export async function languages(getAccessToken${typed ? ': () => Promise<string>' : ''}, sitecoreContextId${typed ? ': string' : ''}) {`,
        '  const xmc = await experimental_createXMCClient({ getAccessToken });',
        `  ${body}`,
        '}',
        ...(after ? [after] : []),
        '',
      ].join('\n');
    const CALL = 'const res = await xmc.sites.listSites';
    /** A client the file creates once, `export const xmc` when `exported`, a call of it, and `after` below. */
    const top = (typed: boolean, after: string, exported = false) =>
      [
        "import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';",
        '',
        `${exported ? 'export ' : ''}const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });`,
        '',
        `export async function sites(sitecoreContextId${typed ? ': string' : ''}) {`,
        `  ${CALL}({ query: { sitecoreContextId } });`,
        '  return res.data;',
        '}',
        ...(after ? ['', after] : []),
        '',
      ].join('\n');
    const shapes = (
      typed: boolean,
    ): Array<[string, Record<string, string>, Record<string, string>]> => {
      const ext = typed ? 'ts' : 'js';
      const one = (text: string, ...todos: Array<[string, string]>) => ({
        input: { [`app.${ext}`]: text },
        output: {
          [`app.${ext}`]: todos.reduce(
            (result, [before, todo]) => withTodo(result, before, todo),
            text,
          ),
        },
      });
      const cases = {
        'an API of it goes into a variable': one(
          app(
            typed,
            'const sitesApi = xmc.sites;\n  const res = await sitesApi.listLanguages({ query: { sitecoreContextId } });\n  return res.data;',
          ),
          [FACTORY, FACTORY_KEPT],
        ),
        'it is destructured': one(
          app(
            typed,
            'const { sites } = xmc;\n  const res = await sites.listLanguages({ query: { sitecoreContextId } });\n  return res.data;',
          ),
          [FACTORY, FACTORY_KEPT],
        ),
        'it is passed to a function': one(
          app(
            typed,
            'return listAll(xmc, sitecoreContextId);',
            `function listAll(c${typed ? ': any' : ''}, sitecoreContextId${typed ? ': string' : ''}) {\n  return c.sites.listSites({ query: { sitecoreContextId } }).then((r${typed ? ': any' : ''}) => r.data);\n}`,
          ),
          [FACTORY, FACTORY_KEPT],
        ),
        'it is returned, after a call of it': one(
          app(
            typed,
            'const res = await xmc.sites.listSites({ query: { sitecoreContextId } });\n  if (res.error) return undefined;\n  return xmc;',
          ),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        'it is exported': one(
          top(typed, '', true),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        'it is in an export list': one(
          top(typed, 'export { xmc };'),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        'it is the default export': one(
          top(typed, 'export default xmc;'),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        'it is put on module.exports': one(
          top(typed, 'module.exports.xmc = xmc;'),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        'it is put on an object': one(
          top(typed, 'export const clients = { xmc };'),
          [FACTORY, FACTORY_KEPT],
          [CALL, CLIENT_ELSEWHERE],
        ),
        // JavaScript has no type arguments.
        ...(typed && {
          'a call of it has a type argument, which the methods of 1.0 do not take': one(
            app(
              typed,
              'const res = await xmc.sites.listSites<false>({ query: { sitecoreContextId } });\n  return res.data;',
            ),
            [FACTORY, FACTORY_KEPT],
            [CALL, CLIENT_ELSEWHERE],
          ),
        }),
      };
      const lib = code`
        import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

        export const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
      `;
      const route = code`
        import { xmc } from './lib';

        export async function GET() {
          const { sites } = xmc;
          return (await sites.listSites({})).data;
        }
      `;
      return [
        ...Object.entries(cases).map(
          ([name, { input, output }]): [string, Record<string, string>, Record<string, string>] => [
            name,
            input,
            output,
          ],
        ),
        [
          'it is exported, and a file that imports it destructures it',
          { [`lib.${ext}`]: lib, [`route.${ext}`]: route },
          { [`lib.${ext}`]: withTodo(lib, FACTORY, FACTORY_KEPT), [`route.${ext}`]: route },
        ],
      ];
    };

    it.each([
      ...shapes(true).map(
        ([name, input, output]) => [`TypeScript: ${name}`, input, output] as const,
      ),
      ...shapes(false).map(
        ([name, input, output]) => [`JavaScript: ${name}`, input, output] as const,
      ),
    ])('%s', (_, input, expected) => {
      const { output } = migrate(input);
      expect(output).toEqual(expected);
      expect(migrate(output).output).toEqual(output);
      for (const [name, text] of Object.entries(output)) {
        if (name.endsWith('.js'))
          expect([...javaScriptErrors(name, text), ...nodeSyntaxErrors(text)]).toEqual([]);
      }
    });
  });

  it('flags the calls of a client whose factory is in a file the run does not include', () => {
    const project = project0x({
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
    const route = project.getSourceFileOrThrow(`${APP_ROOT}/route.ts`);
    transformSourceFiles([route]);
    expect(route.getFullText()).toBe(code`
      import { xmc } from './lib/xmc';

      export async function GET() {
        ${CLIENT_ELSEWHERE}
        const res = await xmc.live.graphql({ body: { query: '{ __typename }' } });
        return Response.json(res.data);
      }
    `);
  });

  describe('used outside the file that creates it, as found in review: the factory is flagged, and no code changes', () => {
    /** The text without the TODO lines the codemod adds. */
    const withoutTodos = (text: string) =>
      text
        .split('\n')
        .filter((line) => !line.trim().startsWith('// TODO(v1): '))
        .join('\n');
    const factory = (ext: 'ts' | 'js', after = '') =>
      [
        "import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';",
        '',
        ...(ext === 'ts' ? ['declare const getAccessToken: () => Promise<string>;', ''] : []),
        `export const xmc = await experimental_createXMCClient({ getAccessToken${ext === 'js' ? ': async () => process.env.TOKEN' : ''} });`,
        ...(after ? ['', after] : []),
      ].join('\n');
    const sites = (typed: boolean) => code`
      export async function sites(sitecoreContextId${typed ? ': string' : ''}) {
        const res = await xmc.sites.listSites({ query: { sitecoreContextId } });
        return res.data;
      }
    `;
    const cases: Array<[string, Record<string, string>, Record<string, number>]> = [
      [
        'a call with a type argument, and a comment inside a call, in files that import it',
        {
          'a.ts': factory('ts') + '\n',
          'b.ts': code`
            import { xmc } from './a';

            export async function names(sitecoreContextId: string) {
              const res = await xmc.sites.listSites<false>({ query: { sitecoreContextId } });
              if (res.error) return [];
              return res.data?.map((site) => site.name);
            }
          `,
          'c.ts': code`
            import { xmc } from './a';

            export async function langs(sitecoreContextId: string) {
              const res = await xmc.sites
                // the languages of the site
                .listLanguages({ query: { sitecoreContextId } });
              if (res.error) return [];
              return res.data;
            }
          `,
        },
        { 'a.ts': 1, 'b.ts': 0, 'c.ts': 0 },
      ],
      [
        'an optional call in a JavaScript file that imports it',
        {
          'xmc.js': factory('js') + '\n',
          'route.js': code`
            import { xmc } from './xmc.js';

            export async function GET(request) {
              const sitecoreContextId = new URL(request.url).searchParams.get('ctx');
              const { data, error } = await xmc?.sites?.listSites({ query: { sitecoreContextId } });
              if (error) return Response.json({ error }, { status: 502 });
              return Response.json(data);
            }
          `,
        },
        { 'xmc.js': 1, 'route.js': 0 },
      ],
      [
        'the module namespace object spread into an object',
        {
          'clients.ts': factory('ts', sites(true)),
          'registry.ts': code`
            import * as clients from './clients';

            const registry: Record<string, any> = { ...clients };

            export async function siteNames(sitecoreContextId: string): Promise<string[]> {
              const res = await registry.xmc.sites.listSites({ query: { sitecoreContextId } });
              if (res.error) throw new Error('failed');
              return res.data.map((site: { name: string }) => site.name);
            }
          `,
        },
        { 'clients.ts': 2, 'registry.ts': 0 },
      ],
      [
        'the module namespace object passed to a function, in JavaScript',
        {
          'clients.js': factory('js', sites(false)),
          'report.js': code`
            import * as clients from './clients.js';

            async function countSites(lib, sitecoreContextId) {
              const res = await lib.xmc.sites.listSites({ query: { sitecoreContextId } });
              if (res.error) return 0;
              return res.data.length;
            }

            export const report = (sitecoreContextId) => countSites(clients, sitecoreContextId);
          `,
        },
        { 'clients.js': 2, 'report.js': 0 },
      ],
      [
        'the module of a dynamic import passed to a function',
        {
          'clients.ts': factory('ts', sites(true)),
          'lazy.ts': code`
            async function count(lib: any, sitecoreContextId: string) {
              const res = await lib.xmc.sites.listSites({ query: { sitecoreContextId } });
              return res.error ? 0 : res.data.length;
            }

            export async function lazyCount(sitecoreContextId: string) {
              return count(await import('./clients'), sitecoreContextId);
            }
          `,
        },
        { 'clients.ts': 2, 'lazy.ts': 0 },
      ],
    ];

    it.each(cases)('%s', (_, files, expectedTodos) => {
      const { output, todos } = migrate(files);
      expect(todos).toEqual(expectedTodos);
      for (const [name, text] of Object.entries(output)) {
        expect(withoutTodos(text)).toBe(files[name]);
        if (name.endsWith('.js'))
          expect([...javaScriptErrors(name, text), ...nodeSyntaxErrors(text)]).toEqual([]);
      }
      const creates = Object.values(output).find((text) => text.includes('export const xmc'));
      expect(creates?.split('\n')).toContain(FACTORY_KEPT);
      expect(creates).toContain('export const xmc = await experimental_createXMCClient(');
      expect(migrate(output).output).toEqual(output);
    });

    it('in a JavaScript app whose imports go by the paths of a jsconfig.json, which the codemod does not read', () => {
      const app = mkdtempSync(join(tmpdir(), 'codemod-jsconfig-'));
      const files: Record<string, string> = {
        'jsconfig.json': JSON.stringify({ compilerOptions: { paths: { '@/*': ['./src/*'] } } }),
        'src/lib/xmc.js': code`
          import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

          export const xmc = await experimental_createXMCClient({ getAccessToken: async () => process.env.SITECORE_TOKEN });
        `,
        'src/app/api/sites/route.js': code`
          import { xmc } from '@/lib/xmc';

          export async function GET(request) {
            const sitecoreContextId = new URL(request.url).searchParams.get('sitecoreContextId');
            const { data, error } = await xmc.sites.listSites({ query: { sitecoreContextId } });
            if (error) return Response.json({ error: 'Could not list the sites' }, { status: 502 });
            return Response.json(data.map((site) => site.name));
          }
        `,
      };
      try {
        for (const [name, text] of Object.entries(files)) {
          mkdirSync(join(app, name, '..'), { recursive: true });
          writeFileSync(join(app, name), text);
        }
        const result = runV1({ paths: [join(app, 'src')], dry: true });
        expect(result.tsconfig).toBeUndefined();
        const changed = result.changed.map((file) => [
          relative(app, file.path).replace(/\\/g, '/'),
          file.todos,
        ]);
        expect(changed).toEqual([['src/lib/xmc.js', 1]]);
        expect(result.changed[0].text.split('\n')).toContain(FACTORY_KEPT);
        expect(withoutTodos(result.changed[0].text)).toBe(files['src/lib/xmc.js']);
      } finally {
        rmSync(app, { recursive: true, force: true });
      }
    });
  });
});

describe('CommonJS', () => {
  it('is not rewritten: each require() of xmc or ai and each API call gets a TODO', () => {
    const files = {
      'server.cjs': code`
        const { experimental_createXMCClient } = require('@sitecore-marketplace-sdk/xmc');

        async function languages(getAccessToken, sitecoreContextId) {
          const xmc = await experimental_createXMCClient({ getAccessToken });
          const res = await xmc.preview.graphql({ body: { query: '{ a }' }, query: { sitecoreContextId } });
          return res.data;
        }
        module.exports = { languages };
      `,
      'browser.js': code`
        async function list(client, sitecoreContextId) {
          const r = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
          return r.data.data;
        }
        module.exports = { list };
      `,
    };
    const { output, todos } = migrate(files);
    expect(output['server.cjs']).toBe(code`
      // TODO(v1): The codemod does not rewrite CommonJS. @sitecore-marketplace-sdk/api replaces the xmc and ai packages: on a server, require createAPIServerClient from @sitecore-marketplace-sdk/api/server (it returns the client itself, without await); in the browser, createAPIClient from @sitecore-marketplace-sdk/api (createAPIClient(client) replaces the XMC and AI modules).
      const { experimental_createXMCClient } = require('@sitecore-marketplace-sdk/xmc');

      async function languages(getAccessToken, sitecoreContextId) {
        const xmc = await experimental_createXMCClient({ getAccessToken });
        // TODO(v1): The codemod does not rewrite CommonJS, so this call of the server client is not rewritten. In 1.0 the calls ${SERVER_CALLS}.
        const res = await xmc.preview.graphql({ body: { query: '{ a }' }, query: { sitecoreContextId } });
        return res.data;
      }
      module.exports = { languages };
    `);
    expect(output['browser.js']).toBe(code`
      async function list(client, sitecoreContextId) {
        // TODO(v1): The codemod does not rewrite CommonJS, so this call is not rewritten. Rewrite it as createAPIClient(client).sites.listSites(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in .data.data.
        const r = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
        return r.data.data;
      }
      module.exports = { list };
    `);
    expect(todos).toEqual({ 'server.cjs': 2, 'browser.js': 1 });
    expect(javaScriptErrors('server.cjs', output['server.cjs'])).toEqual([]);
    expect(migrate(output).output).toEqual(output);
  });
});
