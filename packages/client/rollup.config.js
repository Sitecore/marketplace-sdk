import { readFileSync } from 'node:fs';
import replace from '@rollup/plugin-replace';
import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import dts from 'rollup-plugin-dts';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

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
      }),
      // The version this SDK reports in the handshake (src/version.ts).
      replace({
        preventAssignment: true,
        values: { __CLIENT_SDK_VERSION__: JSON.stringify(version) },
      }),
      terser(), // Minify the output
    ],
    external: ['@sitecore-marketplace-sdk/core'],
  },
  {
    // One declaration file per module format: index.d.ts for `import`, index.d.cts for `require`.
    // A single file has no relative imports, which Node16 resolution can't follow without extensions.
    input: 'src/index.ts',
    output: [{ file: 'dist/index.d.ts' }, { file: 'dist/index.d.cts' }],
    plugins: [dts()],
    external: ['@sitecore-marketplace-sdk/core'],
  },
];
