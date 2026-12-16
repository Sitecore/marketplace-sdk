import { describe, expect, it, vi } from 'vitest';

import { createClient, createConfig } from '../../../shared/src/http';
import { environmentsListLanguages } from '../agent/sdk.gen';
import { graphql as authoringGraphql } from '../authoring/sdk.gen';
import { graphql as contentGraphql } from '../content/sdk.gen';
import { getContentTransferStatus } from '../content-transfer/sdk.gen';
import { retrievePage } from '../pages/sdk.gen';
import { getConfigs } from '../search/sdk.gen';
import { listSites } from '../sites/sdk.gen';
import { generateBrandReview } from '../skills/sdk.gen';

// The same generated function works with any client. These two stand in for the two ways an app
// sends a request: through the host, which adds the access token itself, and straight to the
// Edge Platform proxy with the app's own token.
function requestsOf(config: Parameters<typeof createConfig>[0]) {
  const fetch = vi.fn(async (_request: Request) => Response.json({}));
  const client = createClient(createConfig({ ...config, fetch }));
  const sent = () => fetch.mock.calls[fetch.mock.calls.length - 1][0];
  return { client, sent };
}

const throughHost = (basePath: string) => requestsOf({ baseUrl: `https://example.com${basePath}` });

const overHttp = (basePath: string) =>
  requestsOf({ baseUrl: `https://edge.test${basePath}`, auth: async () => 'app-token' });

describe('generated operations', () => {
  it('send the request with the client they are given', async () => {
    const first = throughHost('/authoring');
    const second = overHttp('/authoring');

    await listSites({ client: first.client, query: { sitecoreContextId: 'ctx-1' } });
    await listSites({ client: second.client, query: { sitecoreContextId: 'ctx-2' } });

    expect(first.sent().method).toBe('GET');
    expect(first.sent().url).toBe('https://example.com/authoring/api/v1/sites?sitecoreContextId=ctx-1');
    expect(second.sent().url).toBe('https://edge.test/authoring/api/v1/sites?sitecoreContextId=ctx-2');
  });

  it('fill in path parameters and send a JSON body', async () => {
    const { client, sent } = throughHost('/authoring');

    await retrievePage({ client, path: { pageId: 'page-1' }, query: { site: 'site-1', language: 'en' } });
    expect(sent().url).toBe(
      'https://example.com/authoring/api/v1/pages/page-1?site=site-1&language=en',
    );

    const skillsApi = throughHost('/stream/ai-skills-api/');
    await generateBrandReview({ client: skillsApi.client, body: { brandkitId: 'kit-1', input: { text: 'Hello' } } });
    expect(skillsApi.sent().method).toBe('POST');
    expect(skillsApi.sent().headers.get('Content-Type')).toBe('application/json');
    expect(await skillsApi.sent().json()).toEqual({ brandkitId: 'kit-1', input: { text: 'Hello' } });
  });

  // Each row is an operation from a different schema. The GraphQL and Content Transfer schemas
  // only declared their bearer scheme in the experimental copies before the schemas were merged.
  const operations = [
    [
      'agent.environmentsListLanguages',
      '/stream/ai-agent-api/',
      (client) => environmentsListLanguages({ client }),
    ],
    ['search.getConfigs', '/search', (client) => getConfigs({ client })],
    ['sites.listSites', '/authoring', (client) => listSites({ client })],
    [
      'pages.retrievePage',
      '/authoring',
      (client) => retrievePage({ client, path: { pageId: 'p' }, query: { site: 's', language: 'en' } }),
    ],
    [
      'authoring.graphql',
      '/v1/authoring',
      (client) => authoringGraphql({ client, body: { query: '{ sites { name } }' } }),
    ],
    [
      'content.graphql',
      '/content/api',
      (client) => contentGraphql({ client, body: { query: '{ item { id } }' } }),
    ],
    [
      'contentTransfer.getContentTransferStatus',
      '/authoring/transfer',
      (client) => getContentTransferStatus({ client, path: { transferId: 't' } }),
    ],
    [
      'skills.generateBrandReview',
      '/stream/ai-skills-api/',
      (client) => generateBrandReview({ client, body: { brandkitId: 'kit-1', input: { text: 'Hello' } } }),
    ],
  ] as const satisfies ReadonlyArray<
    readonly [string, string, (client: ReturnType<typeof createClient>) => Promise<unknown>]
  >;

  it.each(operations)('%s sends the access token of a client that has one', async (_name, basePath, call) => {
    const { client, sent } = overHttp(basePath);
    await call(client);
    expect(sent().headers.get('Authorization')).toBe('Bearer app-token');
  });

  it.each(operations)('%s sends no token with a client that has none', async (_name, basePath, call) => {
    const { client, sent } = throughHost(basePath);
    await call(client);
    expect(sent().headers.has('Authorization')).toBe(false);
  });
});
