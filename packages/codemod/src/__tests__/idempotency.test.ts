import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Project } from 'ts-morph';
import { describe, expect, it } from 'vitest';
import { transformSourceFiles } from '../v1.js';
import { APP_ROOT, code, migrate, project0x } from './harness.js';

const here = dirname(fileURLToPath(import.meta.url));

/** Code the codemod rewrites: the sample apps. */
const sampleApp = (name: string) => readFileSync(join(here, 'fixtures', name, 'input', 'main.ts'), 'utf8').replace(/\r\n/g, '\n');
const rewritten = sampleApp('sample-app');
const rewrittenApi = sampleApp('sample-api-app');

/** Code the codemod only flags: every kind of TODO it writes. */
const flagged = code`
  import { ClientSDK, ErrorCode, type AppType, type HostState, type QueryResult } from '@sitecore-marketplace-sdk/client';
  import { experimental_createAIClient, type experimental_XMC } from '@sitecore-marketplace-sdk/ai';

  const config = {
    target: window.parent,
    events: { onRouteUpdate: () => {} },
    navbarItems: { appLogo: '', appName: '', menu: [{ label: 'Home', icon: document.body }], helpLinks: [] },
  };

  export type Portal = HostState<'portal'>;
  export type Old = [AppType, QueryResult<'host.state'>, experimental_XMC];

  export async function everything(client: ClientSDK, api: any, log: (value: unknown) => void) {
    await ClientSDK.init(config as never);
    const res = await client.query('application.context');
    log(res);
    if (res.isError) log(res.error);
    const sites = await api.query('xmc.xmapp.listSites', { params: {} });
    log(sites.data?.data);
    await (client as ClientSDK | undefined)?.query('xmc.sites.listSites');
    const listed = await client.query('xmc.sites.listSites');
    if (listed.isError) log(listed.data?.error);
    const ai = await experimental_createAIClient({ getAccessToken: async () => '' });
    const { data, error } = await ai.skills.generateBrandReview({ body: { brandkitId: '', input: {} } });
    log([data, error, (globalThis as any).process.env.EDGE_PLATFORM_PROXY_URL]);
    const state = await client.query('host.state', { subscribe: true, onSuccess: log });
    const page = await client.query('pages.context', { subscribe: true, onSuccess: log });
    log([state.data, page.data, page.unsubscribe]);
    await client.query('host.route');
    await client.query('host.user', { onError: log });
    client.subscribe('pages.content.fieldsUpdated', { onData: log, onError: log });
    client.emitRouteEvent('/a').then(() => log('sent'));
    log((window as any).sitecore_marketplace__clientSdk);
    log(ErrorCode.HOST_NOT_READY);
    return client.query('site.context').catch((error) => error.message === 'Request timed out');
  }
`;

/** The shapes found in review: a call that reads the result of another, re-exports, a name the file takes, a destructured server client. */
const fromReview = code`
  import type { ClientSDK } from '@sitecore-marketplace-sdk/client';
  import { experimental_createXMCClient, type experimental_Pages, type experimental_XMC } from '@sitecore-marketplace-sdk/xmc';

  export type { experimental_Sites } from '@sitecore-marketplace-sdk/xmc';
  export * from '@sitecore-marketplace-sdk/ai';

  export function Pages(page: experimental_Pages.Page) {
    return page.id;
  }

  export async function firstSite(client: ClientSDK, ctx: { client: ClientSDK } | undefined, sitecoreContextId: string) {
    try {
      const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
      const site = await client.query('xmc.sites.retrieveSite', {
        params: {
          path: { siteId: sites.data!.data![0].id! },
          query: { sitecoreContextId } // the context
        },
        timeoutMs: 1000,
      });
      const other = await ctx?.client.query('xmc.sites.listSites');
      return [site.data?.data, other];
    } catch {
      return undefined;
    }
  }

  export async function languages(getAccessToken: () => Promise<string>, typed: experimental_XMC) {
    const { sites } = await experimental_createXMCClient({ getAccessToken });
    const res = await sites.listLanguages({});
    const more = await typed.sites.listLanguages({});
    return [res.data, more.data];
  }
`;

/** The same in JavaScript, and in CommonJS, which the api transform only flags. */
const fromReviewInJavaScript = code`
  import { ClientSDK } from '@sitecore-marketplace-sdk/client';
  import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

  export async function read(ctx, getAccessToken) {
    const client = await ClientSDK.init({ target: window.parent });
    const { data, error } = await client.query('application.urlState');
    if (error) return { view: null, result: error.message };
    const res = await ctx?.client.query('xmc.sites.listSites', { params: {} });
    const { sites } = await experimental_createXMCClient({ getAccessToken });
    return { view: data?.state, sites: res?.data?.data, languages: (await sites.listLanguages({})).data };
  }
`;
const fromReviewInCommonJs = code`
  const { experimental_createXMCClient } = require('@sitecore-marketplace-sdk/xmc');

  async function languages(getAccessToken, client) {
    const xmc = await experimental_createXMCClient({ getAccessToken });
    const res = await xmc.preview.graphql({ body: { query: '{ a }' } });
    const r = await client.query('xmc.sites.listSites', { params: {} });
    return [res.data, r.data.data];
  }
  module.exports = { languages };
`;

/** The shapes found in the demo and sample apps: a key narrowed by its type, a client that may be missing, timeoutMs. */
const fromApps = code`
  import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

  type Endpoint = 'xmc.agent.sitesGetSitesList' | 'xmc.agent.jobsGetJob';

  export async function send(client: ClientSDK | null, endpoint: Endpoint, sitecoreContextId: string) {
    switch (endpoint) {
      case 'xmc.agent.sitesGetSitesList':
        return (await client!.query(endpoint, { params: { query: { sitecoreContextId } } })).data?.data;
    }
    const sites = await client?.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
    await client?.mutate('xmc.sites.deleteSite', { params: { path: { siteId: '1' } } });
    const status = await client!.query('xmc.contentTransfer.getContentTransferStatus', {
      params: { path: { transferId: '1' } },
      timeoutMs: 300000,
    });
    const { data } = (await client?.query('application.urlState')) ?? {};
    return [sites?.data?.data, status.data?.data, data?.state];
  }

  export const sendAny = (client: ClientSDK, endpoint: Endpoint) => client.query(endpoint);
`;

describe.each([
  ['code it rewrites', rewritten, 'main.ts'],
  ['API code it rewrites', rewrittenApi, 'main.ts'],
  ['code it only flags', flagged, 'main.ts'],
  ['the shapes found in the demo and sample apps', fromApps, 'main.ts'],
  ['the shapes found in review', fromReview, 'main.ts'],
  ['the shapes found in review, in JavaScript', fromReviewInJavaScript, 'main.js'],
  ['the shapes found in review, in CommonJS', fromReviewInCommonJs, 'main.cjs'],
])('a second run over %s', (_, input, name) => {
  const project = project0x({ [name]: input });
  const [sourceFile] = project.getSourceFiles();
  // Every run migrates the file: none leaves it as it was because a rule failed.
  const notMigrated = new Map();
  transformSourceFiles([sourceFile], undefined, notMigrated);
  const once = sourceFile.getFullText();

  it('changes something the first time', () => {
    expect(once).not.toBe(input);
    expect(notMigrated.size).toBe(0);
  });

  it('changes nothing where the 0.x packages are still installed', () => {
    const again = transformSourceFiles([sourceFile], undefined, notMigrated);
    expect(sourceFile.getFullText()).toBe(once);
    expect(again.size).toBe(0);
    expect(notMigrated.size).toBe(0);
  });

  it('changes nothing where no SDK package is installed', () => {
    const bare = new Project({ skipAddingFilesFromTsConfig: true, compilerOptions: { noEmit: true, types: [], allowJs: true } });
    const copy = bare.createSourceFile(join(here, 'again', name), once);
    transformSourceFiles([copy], undefined, notMigrated);
    expect(copy.getFullText()).toBe(once);
    expect(notMigrated.size).toBe(0);
  });
});

describe('a run over part of an app, then over all of it', () => {
  // lib/xmc.ts exports the server client: no run rewrites it, or its calls in route.ts.
  const files = {
    'lib/xmc.ts': code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      export const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
    `,
    'route.ts': code`
      import { xmc } from './lib/xmc';

      export async function GET() {
        try {
          const res = await xmc.authoring.graphql({ body: { query: '{ __typename }' } });
          return Response.json(res.data?.data);
        } catch {
          return Response.json(null);
        }
      }
    `,
  };

  it('gives what one run over all of it gives', () => {
    const { output: whole } = migrate(files);
    const project = project0x(files);
    const route = project.getSourceFileOrThrow(`${APP_ROOT}/route.ts`);
    const lib = project.getSourceFileOrThrow(`${APP_ROOT}/lib/xmc.ts`);

    transformSourceFiles([route]);
    const part = route.getFullText();
    expect(part).not.toBe(files['route.ts']);
    expect(transformSourceFiles([route]).size).toBe(0);
    expect(route.getFullText()).toBe(part);

    transformSourceFiles([route, lib]);
    expect(route.getFullText()).toBe(whole['route.ts']);
    expect(lib.getFullText()).toBe(whole['lib/xmc.ts']);
    expect(transformSourceFiles([route, lib]).size).toBe(0);
  });

  it('gives what one run over all of it gives, when the part is the file that creates the client', () => {
    const { output: whole } = migrate(files);
    const project = project0x(files);
    const route = project.getSourceFileOrThrow(`${APP_ROOT}/route.ts`);
    const lib = project.getSourceFileOrThrow(`${APP_ROOT}/lib/xmc.ts`);

    // The client is exported: the factory stays, with a TODO.
    transformSourceFiles([lib]);
    expect(lib.getFullText()).toContain(
      '// TODO(v1): The codemod rewrites a server client only where',
    );
    expect(lib.getFullText()).toContain('await experimental_createXMCClient(');
    expect(route.getFullText()).toBe(files['route.ts']);

    transformSourceFiles([route, lib]);
    expect(route.getFullText()).toBe(whole['route.ts']);
    expect(lib.getFullText()).toBe(whole['lib/xmc.ts']);
  });

  it('flags a statement that calls clients of two other files once, whatever part of the app the run includes', () => {
    // One statement calls two clients, which two files create.
    const client = (name: string) => code`
      import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

      export const ${name} = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
    `;
    const shared = {
      'lib/xmc.ts': client('xmc'),
      'lib/preview.ts': client('preview'),
      'route.ts': code`
        import { xmc } from './lib/xmc';
        import { preview } from './lib/preview';

        export async function GET() {
          try {
            const [sites, page] = [(await xmc.sites.listSites({})).data, (await preview.preview.graphql({ body: { query: '{ __typename }' } })).data];
            return Response.json([sites, page?.data]);
          } catch {
            return Response.json(null);
          }
        }
      `,
    };
    const { output: whole } = migrate(shared);
    const project = project0x(shared);
    const file = (name: string) => project.getSourceFileOrThrow(`${APP_ROOT}/${name}`);
    const [route, xmc, preview] = [file('route.ts'), file('lib/xmc.ts'), file('lib/preview.ts')];
    const todo = 'This call of a 0.x server client is not rewritten';
    expect(whole['route.ts'].split(todo).length - 1).toBe(1);
    expect(whole['route.ts']).toContain(
      '[(await xmc.sites.listSites({})).data, (await preview.preview.graphql(',
    );

    transformSourceFiles([route]);
    expect(route.getFullText()).toBe(whole['route.ts']);
    transformSourceFiles([route, xmc]);
    expect(route.getFullText()).toBe(whole['route.ts']);
    expect(xmc.getFullText()).toBe(whole['lib/xmc.ts']);
    transformSourceFiles([route, xmc, preview]);
    expect(route.getFullText()).toBe(whole['route.ts']);
    expect(preview.getFullText()).toBe(whole['lib/preview.ts']);
  });
});
