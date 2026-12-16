// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import resolve from '@rollup/plugin-node-resolve';
import { rollup } from 'rollup';
import { beforeAll, describe, expect, it } from 'vitest';

// Bundles the built package the way an app's bundler does, and checks what ends up in the bundle.
// `pnpm test` builds the package first.
const dist = fileURLToPath(new URL('../../dist/', import.meta.url)).replace(/\\/g, '/');

const apis = {
  agent: 'createAgentClient',
  authoring: 'createAuthoringClient',
  content: 'createContentClient',
  'content-transfer': 'createContentTransferClient',
  pages: 'createPagesClient',
  search: 'createSearchClient',
  sites: 'createSitesClient',
  skills: 'createSkillsClient',
};
type Folder = keyof typeof apis;
const folders = Object.keys(apis) as Folder[];

/** The URLs of the operations of an API, as the generated code has them. */
const urlsOf = (folder: Folder): Set<string> =>
  new Set(
    [
      ...readFileSync(new URL(`../${folder}/sdk.gen.ts`, import.meta.url), 'utf8').matchAll(
        /url: '([^']+)'/g,
      ),
    ].map((match) => match[1]),
  );

/** The URLs of the other APIs that this one does not have. */
const urlsOnlyOthersHave = (folder: Folder): string[] => {
  const own = urlsOf(folder);
  return folders
    .filter((other) => other !== folder)
    .flatMap((other) => [...urlsOf(other)])
    .filter((url) => !own.has(url));
};

/** Bundles a module that imports from the built entry points, and returns the code. */
async function bundle(code: string): Promise<string> {
  const build = await rollup({
    input: 'app',
    plugins: [
      {
        name: 'app',
        resolveId: (id) => (id === 'app' ? id : null),
        load: (id) => (id === 'app' ? code : null),
      },
      // Reads "sideEffects": false from package.json, as the bundlers of apps do.
      resolve(),
    ],
    onwarn: () => undefined,
  });
  try {
    const { output } = await build.generate({ format: 'esm' });
    return output.map((file) => (file.type === 'chunk' ? file.code : '')).join('\n');
  } finally {
    await build.close();
  }
}

beforeAll(() => {
  if (!existsSync(`${dist}index.esm.js`)) {
    throw new Error(`Build the package first: ${dist} has no index.esm.js`);
  }
});

describe('a bundle of one API', () => {
  it.each(folders)('has the operations of %s and none of the other APIs', async (folder) => {
    const code = await bundle(`
      import { hostTransport } from '${dist}index.esm.js';
      import { ${apis[folder]} } from '${dist}${folder}.esm.js';
      export const api = ${apis[folder]}(hostTransport({ fetch }));
    `);

    expect([...urlsOf(folder)].some((url) => code.includes(`"${url}"`))).toBe(true);
    expect(urlsOnlyOthersHave(folder).filter((url) => code.includes(`"${url}"`))).toEqual([]);
  });

  it('on a server has the HTTP transport, not the host transport, and no other API', async () => {
    const code = await bundle(`
      import { httpTransport } from '${dist}server.esm.js';
      import { createSitesClient } from '${dist}sites.esm.js';
      export const api = createSitesClient(httpTransport({ getAccessToken: () => 'token' }));
    `);

    expect(code).toContain('edge-platform.sitecorecloud.io');
    expect(code).not.toContain('needs a ClientSDK that has fetch()');
    expect(urlsOnlyOthersHave('sites').filter((url) => code.includes(`"${url}"`))).toEqual([]);
  });
});
