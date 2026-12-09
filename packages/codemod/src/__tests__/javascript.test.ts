import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { runV1, V1_TRANSFORMS } from '../v1.js';
import { code, errors1x, javaScriptErrors, migrate } from './harness.js';

/** A route of a Next.js app written in JavaScript, as the nextjs sample has one. */
const route = code`
  import { experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

  export async function GET() {
    try {
      const xmc = await experimental_createXMCClient({ getAccessToken: async () => 'token' });
      const res = await xmc.sites.listLanguages({ query: { sitecoreContextId: 'x' } });
      return Response.json(res.data);
    } catch {
      return Response.json([]);
    }
  }
`;

const migratedRoute = code`
  import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

  export async function GET() {
    try {
      const xmc = createAPIServerClient({ getAccessToken: async () => 'token' });
      const res = await xmc.sites.listLanguages({ query: { sitecoreContextId: 'x' } });
      return Response.json(res);
    } catch {
      return Response.json([]);
    }
  }
`;

describe('JavaScript files, in an app whose tsconfig has no allowJs', () => {
  const app = mkdtempSync(join(tmpdir(), 'codemod-js-'));
  const write = (name: string, text: string) => {
    mkdirSync(join(app, name, '..'), { recursive: true });
    writeFileSync(join(app, name), text);
  };
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        target: 'esnext',
        module: 'esnext',
        moduleResolution: 'bundler',
        strict: true,
      },
    }),
  );
  write('app/api/route.js', route);
  write('app/api/other.mjs', route);
  // Build output: never the app's own code.
  write('dist/route.js', route);
  write('app/vendor.min.js', route);
  afterAll(() => rmSync(app, { recursive: true, force: true }));

  const changedFiles = (result: ReturnType<typeof runV1>) =>
    result.changed.map((file) => relative(app, file.path).replace(/\\/g, '/')).sort();

  it('migrates a .js file given by its path, and the result compiles against 1.0', () => {
    const result = runV1({ paths: [join(app, 'app/api/route.js')], dry: true });
    expect(changedFiles(result)).toEqual(['app/api/route.js']);
    expect(result.changed[0].text).toBe(migratedRoute);
    expect(errors1x({ 'route.ts': result.changed[0].text })).toEqual([]);
  });

  it('migrates the JavaScript of a folder, without the build output, and changes nothing the second time', () => {
    const first = runV1({ paths: [app] });
    expect(changedFiles(first)).toEqual(['app/api/other.mjs', 'app/api/route.js']);
    expect(readFileSync(join(app, 'app/api/route.js'), 'utf8')).toBe(migratedRoute);
    expect(readFileSync(join(app, 'dist/route.js'), 'utf8')).toBe(route);
    expect(readFileSync(join(app, 'app/vendor.min.js'), 'utf8')).toBe(route);
    expect(runV1({ paths: [app] }).changed).toEqual([]);
  });

  it('skips a file it can not read, and says so', () => {
    write('app/page.vue', route);
    const result = runV1({ paths: [join(app, 'app/page.vue')], dry: true });
    expect(result.changed).toEqual([]);
    expect(result.skipped).toEqual([join(app, 'app/page.vue')]);
  });
});

/** JavaScript that each transform rewrites, by the name of the transform. */
const javaScript: Record<string, string> = {
  'core-renames': code`
    import { ClientSDK, ErrorCode } from '@sitecore-marketplace-sdk/client';

    export async function access(log) {
      const client = await ClientSDK.init({ target: window.parent });
      try {
        const app = await client.query('application.context');
        log(app.data?.resources, app.data?.touchpoints?.map((point) => point.touchpointId));
      } catch (error) {
        if (error.code === ErrorCode.HOST_NOT_READY) log(error);
      }
    }
  `,
  'type-renames': code`
    import { AllowedTouchpoints, Permissions } from '@sitecore-marketplace-sdk/client';

    export const points = [AllowedTouchpoints, Permissions];
  `,
  api: code`
    import { ClientSDK } from '@sitecore-marketplace-sdk/client';
    import { XMC, experimental_createXMCClient } from '@sitecore-marketplace-sdk/xmc';

    export async function start(sitecoreContextId, maybe, ctx) {
      const client = await ClientSDK.init({ target: window.parent, modules: [XMC] });
      try {
        const sites = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } }, timeoutMs: 1000 });
        const site = await client.query('xmc.sites.retrieveSite', { params: { path: { siteId: sites.data.data[0].id } } });
        await maybe?.mutate('xmc.sites.deleteSite', { params: { path: { siteId: '1' } } });
        const languages = await ctx?.client.query('xmc.sites.listLanguages');
        return [site.data?.data, (await maybe?.query('xmc.sites.listLanguages'))?.data?.data, languages];
      } catch {
        return [];
      }
    }

    export async function languages(getAccessToken, sitecoreContextId) {
      const xmc = await experimental_createXMCClient({ getAccessToken });
      const { sites } = await experimental_createXMCClient({ getAccessToken });
      try {
        const { data } = await xmc.sites.listLanguages({ query: { sitecoreContextId } });
        const page = await xmc.preview.graphql({ body: { query: '{ a }' } });
        return [data, page.data?.data, sites];
      } catch {
        return [];
      }
    }

    export { experimental_Sites } from '@sitecore-marketplace-sdk/xmc';
  `,
  events: code`
    import { ClientSDK } from '@sitecore-marketplace-sdk/client';

    export async function listen(navigate, show) {
      const client = await ClientSDK.init({
        target: window.parent,
        events: { onRouteUpdate: (route) => navigate(route), onPageContextUpdate: show },
      });
      const watched = client.query('pages.context', { subscribe: true, onSuccess: show });
      client.subscribe('pages.content.fieldsUpdated', { onData: show });
      return () => watched.then((res) => res.unsubscribe?.());
    }
  `,
  results: code`
    import { ClientSDK } from '@sitecore-marketplace-sdk/client';

    export async function read(log) {
      const client = await ClientSDK.init({ target: window.parent });
      const { data, error } = await client.query('application.urlState');
      if (error) return { view: null, result: error.message };
      client.mutate('pages.reloadCanvas', { onSuccess: () => log('reloaded'), onError: (e) => log(e) });
      return { view: data?.state, result: 'read' };
    }
  `,
  routes: code`
    import { ClientSDK } from '@sitecore-marketplace-sdk/client';

    export async function go(path) {
      const client = await ClientSDK.init({ target: window.parent });
      await client.emitRouteEvent(path);
      return client;
    }
  `,
  flags: code`
    import { ClientSDK } from '@sitecore-marketplace-sdk/client';

    export const start = () =>
      ClientSDK.init({
        target: window.parent,
        navbarItems: { appLogo: '', appName: '', menu: [{ label: 'Home', icon: document.body }], helpLinks: [] },
      });
    export const shared = () => window.sitecore_marketplace__clientSdk;
  `,
};

describe('the output for a JavaScript file', () => {
  it('is found to have TypeScript syntax when it has some', () => {
    // The control for the tests below: the check sees TypeScript syntax in a .js file.
    expect(javaScriptErrors('app.js', 'const error = caught as Error;')).toEqual([
      'Type assertion expressions can only be used in TypeScript files.',
    ]);
  });

  it.each(V1_TRANSFORMS.map((transform) => [transform.name, transform] as const))(
    'of the %s transform is JavaScript',
    (name, transform) => {
      const input = javaScript[name];
      expect(javaScriptErrors('app.js', input)).toEqual([]);
      const once = migrate({ 'app.js': input }, [transform]).output['app.js'];
      expect(once).not.toBe(input);
      expect(javaScriptErrors('app.js', once)).toEqual([]);
      expect(javaScriptErrors('app.js', migrate({ 'app.js': input }).output['app.js'])).toEqual([]);
    },
  );
});
