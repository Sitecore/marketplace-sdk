import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import * as agent from '../agent/sdk.gen';
import * as authoring from '../authoring/sdk.gen';
import { basePaths } from '../base-paths';
import * as content from '../content/sdk.gen';
import * as contentTransfer from '../content-transfer/sdk.gen';
import * as pages from '../pages/sdk.gen';
import * as search from '../search/sdk.gen';
import * as sites from '../sites/sdk.gen';
import * as skills from '../skills/sdk.gen';

const src = join(dirname(fileURLToPath(import.meta.url)), '..');

// One folder per schema, with the number of operations each one has today.
const apis = {
  agent: { sdk: agent, operations: 39 },
  authoring: { sdk: authoring, operations: 1 },
  content: { sdk: content, operations: 1 },
  'content-transfer': { sdk: contentTransfer, operations: 8 },
  pages: { sdk: pages, operations: 19 },
  search: { sdk: search, operations: 1 },
  sites: { sdk: sites, operations: 58 },
  skills: { sdk: skills, operations: 1 },
};

// The folders under src that are written by hand. Every other folder is generated from a schema.
const handWritten = ['__tests__', 'clients', 'transport'];

const generatedFolders = () =>
  readdirSync(src, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !handWritten.includes(entry.name))
    .map((entry) => entry.name)
    .sort();

describe('generated code', () => {
  it('has one folder per schema, and no browser, experimental or xmapp copy', () => {
    expect(generatedFolders()).toEqual(Object.keys(apis).sort());
  });

  it('has a base path for every folder, in the module the generator reads', () => {
    expect(Object.keys(basePaths).sort()).toEqual(Object.keys(apis).sort());
    for (const folder of Object.keys(apis) as Array<keyof typeof basePaths>) {
      // The generator stamps the base path into the types of the API.
      const types = readFileSync(join(src, folder, 'types.gen.ts'), 'utf8');
      expect(types, folder).toContain("'https://example.com" + basePaths[folder] + "'");
    }
  });

  it.each(Object.keys(apis))('%s holds only the generated files', (folder) => {
    const files = readdirSync(join(src, folder)).sort();
    const allowed = ['index.ts', 'schemas.gen.ts', 'sdk.gen.ts', 'types.gen.ts'];
    expect(files.filter((file) => !allowed.includes(file))).toEqual([]);
    expect(files).toEqual(expect.arrayContaining(['index.ts', 'sdk.gen.ts', 'types.gen.ts']));
  });

  it.each(Object.keys(apis))('%s has no experimental_ name and creates no client', (folder) => {
    for (const file of readdirSync(join(src, folder))) {
      const source = readFileSync(join(src, folder, file), 'utf8');
      expect(source, `${folder}/${file}`).not.toContain('experimental_');
      expect(source, `${folder}/${file}`).not.toContain('./client.gen');
      expect(source, `${folder}/${file}`).not.toContain('= createClient(');
    }
  });

  it.each(Object.keys(apis))('%s takes the client as a required option', (folder) => {
    const source = readFileSync(join(src, folder, 'sdk.gen.ts'), 'utf8');
    expect(source).toContain('  client: Client;');
    expect(source).not.toContain('client?: Client');
  });

  it.each(Object.entries(apis))('%s keeps every operation', (_folder, { sdk, operations }) => {
    const functions = Object.values(sdk).filter((value) => typeof value === 'function');
    expect(functions).toHaveLength(operations);
  });
});
