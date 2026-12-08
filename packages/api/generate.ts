import { createClient } from '@hey-api/openapi-ts';
import { generatorOutput } from '../shared/generator-output';
import { defineHttpClientConfig } from '../shared/plugins/http-client';
import { defineNamespaceTransformerConfig } from '../shared/plugins/namespace-transformer';
import { defineSchemaPatcherConfig } from '../shared/plugins/schema-patcher';
import { basePaths } from './src/base-paths';

/**
 * One entry per schema. Each schema is generated once, into `src/<folder>`:
 * - `schema`: the file in `./schema`.
 * - `namespace`: the TypeScript namespace that wraps the generated types.
 *
 * Where the API lives behind the Edge Platform proxy is in `src/base-paths.ts`, which the
 * clients read at run time too.
 */
const apis = [
  { folder: 'agent', schema: 'agent.json', namespace: 'Agent' },
  { folder: 'authoring', schema: 'authoring.yaml', namespace: 'Authoring' },
  { folder: 'content', schema: 'content.yaml', namespace: 'Content' },
  { folder: 'content-transfer', schema: 'content-transfer.yaml', namespace: 'ContentTransfer' },
  { folder: 'pages', schema: 'pages.json', namespace: 'Pages' },
  { folder: 'search', schema: 'search.json', namespace: 'Search' },
  { folder: 'sites', schema: 'sites.json', namespace: 'Sites' },
  { folder: 'skills', schema: 'skills.json', namespace: 'Skills' },
] as const;

for (const api of apis) {
  await createClient({
    input: `./schema/${api.schema}`,
    output: generatorOutput(`./src/${api.folder}`),
    plugins: [
      defineSchemaPatcherConfig({ basePath: basePaths[api.folder] }),
      defineHttpClientConfig(),
      '@hey-api/schemas',
      // No default client: every generated function takes the client that sends
      // the request, through the host in the browser or over HTTP on a server.
      { name: '@hey-api/sdk', client: false },
      {
        enums: 'javascript',
        name: '@hey-api/typescript',
      },
      defineNamespaceTransformerConfig({
        namespace: api.namespace,
        timeoutOptions: true,
      }),
    ],
  });
}
