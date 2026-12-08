import { createClient } from '@hey-api/openapi-ts';
import { generatorOutput } from '../shared/generator-output';
import { defineHttpClientConfig } from '../shared/plugins/http-client';
import { defineNamespaceTransformerConfig } from '../shared/plugins/namespace-transformer';
import { defineSchemaPatcherConfig } from '../shared/plugins/schema-patcher';

/**
 * One entry per schema. Each schema is generated once, into `src/<folder>`:
 * - `schema`: the file in `./schema`.
 * - `namespace`: the TypeScript namespace that wraps the generated types.
 * - `basePath`: where the API lives behind the Edge Platform proxy.
 *
 * The content schema serves both the Preview and the Delivery API: the same
 * operations, told apart by the Sitecore context ID of the call.
 */
const apis = [
  { folder: 'agent', schema: 'agent.json', namespace: 'Agent', basePath: '/stream/ai-agent-api/' },
  { folder: 'authoring', schema: 'authoring.yaml', namespace: 'Authoring', basePath: '/v1/authoring' },
  { folder: 'content', schema: 'content.yaml', namespace: 'Content', basePath: '/content/api' },
  {
    folder: 'content-transfer',
    schema: 'content-transfer.yaml',
    namespace: 'ContentTransfer',
    basePath: '/authoring/transfer',
  },
  { folder: 'pages', schema: 'pages.json', namespace: 'Pages', basePath: '/authoring' },
  { folder: 'search', schema: 'search.json', namespace: 'Search', basePath: '/search' },
  { folder: 'sites', schema: 'sites.json', namespace: 'Sites', basePath: '/authoring' },
  { folder: 'skills', schema: 'skills.json', namespace: 'Skills', basePath: '/stream/ai-skills-api/' },
];

for (const api of apis) {
  await createClient({
    input: `./schema/${api.schema}`,
    output: generatorOutput(`./src/${api.folder}`),
    plugins: [
      defineSchemaPatcherConfig({ basePath: api.basePath }),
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
