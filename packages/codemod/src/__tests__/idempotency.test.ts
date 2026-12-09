import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Project } from 'ts-morph';
import { describe, expect, it } from 'vitest';
import { transformSourceFiles } from '../v1.js';
import { code, project0x } from './harness.js';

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
  ['code it rewrites', rewritten],
  ['API code it rewrites', rewrittenApi],
  ['code it only flags', flagged],
  ['the shapes found in the demo and sample apps', fromApps],
])('a second run over %s', (_, input) => {
  const project = project0x({ 'main.ts': input });
  const [sourceFile] = project.getSourceFiles();
  transformSourceFiles([sourceFile]);
  const once = sourceFile.getFullText();

  it('changes something the first time', () => {
    expect(once).not.toBe(input);
  });

  it('changes nothing where the 0.x packages are still installed', () => {
    const again = transformSourceFiles([sourceFile]);
    expect(sourceFile.getFullText()).toBe(once);
    expect(again.size).toBe(0);
  });

  it('changes nothing where no SDK package is installed', () => {
    const bare = new Project({ skipAddingFilesFromTsConfig: true, compilerOptions: { noEmit: true, types: [] } });
    const copy = bare.createSourceFile(join(here, 'again', 'main.ts'), once);
    transformSourceFiles([copy]);
    expect(copy.getFullText()).toBe(once);
  });
});
