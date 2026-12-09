import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { runV1 } from '../v1.js';
import { code, errors1x } from './harness.js';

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
