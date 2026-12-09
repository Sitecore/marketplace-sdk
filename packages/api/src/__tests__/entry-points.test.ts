// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import * as agent from '../clients/agent';
import * as authoring from '../clients/authoring';
import * as content from '../clients/content';
import * as contentTransfer from '../clients/content-transfer';
import * as pages from '../clients/pages';
import * as search from '../clients/search';
import * as sites from '../clients/sites';
import * as skills from '../clients/skills';

const manifest = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
const rollupConfig = readFileSync(new URL('../../rollup.config.js', import.meta.url), 'utf8');

const apis = [
  'agent',
  'authoring',
  'content',
  'content-transfer',
  'pages',
  'search',
  'sites',
  'skills',
];

describe('the entry points', () => {
  it('are the client of every API, the server transport, and one per API', () => {
    expect(Object.keys(manifest.exports)).toEqual([
      '.',
      './server',
      ...apis.map((api) => `./${api}`),
    ]);
  });

  it('each has an ES module, a CommonJS file and the declarations of both', () => {
    for (const [subpath, conditions] of Object.entries(manifest.exports)) {
      const name = subpath === '.' ? 'index' : subpath.slice(2);
      expect(conditions).toEqual({
        import: { types: `./dist/${name}.d.ts`, default: `./dist/${name}.esm.js` },
        require: { types: `./dist/${name}.d.cts`, default: `./dist/${name}.cjs` },
      });
    }
  });

  it('each is built, and found by TypeScript projects that resolve the Node 10 way', () => {
    for (const subpath of Object.keys(manifest.exports)) {
      const name = subpath === '.' ? 'index' : subpath.slice(2);
      expect(rollupConfig).toMatch(new RegExp(`'?${name}'?: 'src/`));
      if (subpath !== '.')
        expect(manifest.typesVersions['*'][name]).toEqual([`./dist/${name}.d.ts`]);
    }
  });

  // Lets a bundler leave out the modules of the APIs an app does not import.
  it('have no side effects when they load', () => {
    expect(manifest.sideEffects).toBe(false);
  });

  it('of an API export its client factory and its types, nothing else', () => {
    const modules = { agent, authoring, content, contentTransfer, pages, search, sites, skills };
    for (const [name, module] of Object.entries(modules)) {
      const factory = `create${name[0].toUpperCase()}${name.slice(1)}Client`;
      // The namespace of the generated types, when it holds values such as enums.
      const namespace = factory.slice('create'.length, -'Client'.length);
      expect(Object.keys(module).filter((key) => key !== namespace)).toEqual([factory]);
    }
  });
});
