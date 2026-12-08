import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import dts from 'rollup-plugin-dts';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const external = ['@sitecore-marketplace-sdk/core', '@sitecore-marketplace-sdk/client'];

export default [
  {
    input: 'src/index.ts',
    output: [
      {
        file: 'dist/index.cjs', // CommonJS output
        format: 'cjs',
        sourcemap: true,
      },
      {
        file: 'dist/index.esm.js', // ES module output
        format: 'esm',
        sourcemap: true,
      },
    ],
    plugins: [
      resolve(),
      typescript({
        tsconfig: './tsconfig.json',
        module: 'ESNext',
        // The second build below emits the declarations.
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
  {
    // One declaration file per module format: index.d.ts for `import`, index.d.cts for `require`.
    // A single file has no relative imports, which Node16 resolution can't follow without extensions.
    input: 'src/index.ts',
    output: [{ file: 'dist/index.d.ts' }, { file: 'dist/index.d.cts' }],
    plugins: [dts()],
    external,
  },
];
