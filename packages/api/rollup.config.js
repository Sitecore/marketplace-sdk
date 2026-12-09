import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import dts from 'rollup-plugin-dts';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// One entry point per package export: the API client of every API (`.`), the server transport
// (`./server`), and the client of each API on its own (`./sites`, ...). The exports of
// package.json list the same names.
export const entries = {
  index: 'src/index.ts',
  server: 'src/server.ts',
  agent: 'src/clients/agent.ts',
  authoring: 'src/clients/authoring.ts',
  content: 'src/clients/content.ts',
  'content-transfer': 'src/clients/content-transfer.ts',
  pages: 'src/clients/pages.ts',
  search: 'src/clients/search.ts',
  sites: 'src/clients/sites.ts',
  skills: 'src/clients/skills.ts',
};

const external = ['@sitecore-marketplace-sdk/core'];

export default [
  {
    input: entries,
    // Code that several entries use goes in a chunk of its own, so an app that imports one API
    // loads that API and the shared code, not the other APIs.
    output: [
      {
        dir: 'dist',
        format: 'cjs',
        entryFileNames: '[name].cjs',
        chunkFileNames: 'chunks/[name].cjs',
        sourcemap: true,
      },
      {
        dir: 'dist',
        format: 'esm',
        entryFileNames: '[name].esm.js',
        chunkFileNames: 'chunks/[name].esm.js',
        sourcemap: true,
      },
    ],
    plugins: [
      resolve(),
      typescript({
        tsconfig: './tsconfig.json',
        module: 'ESNext',
        // The builds below emit the declarations.
        declaration: false,
        declarationMap: false,
        composite: false,
        // The HTTP client is compiled from packages/shared/src.
        rootDir: path.resolve(__dirname, '..'),
      }),
      terser(), // Minify the output
    ],
    external,
  },
  // One declaration file per entry and module format: <name>.d.ts for `import`, <name>.d.cts for
  // `require`. Each file stands alone: it has no relative imports, which Node16 resolution can't
  // follow without extensions.
  ...Object.entries(entries).map(([name, input]) => ({
    input,
    output: [{ file: `dist/${name}.d.ts` }, { file: `dist/${name}.d.cts` }],
    plugins: [dts()],
    external,
  })),
];
