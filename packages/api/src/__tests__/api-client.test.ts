import { afterEach, describe, expect, it, vi } from 'vitest';

import { createAPIClient } from '../index';
import { createAPIServerClient } from '../server';
import { isAPIError } from '../errors';
import { overHttp, pathOf, throughHost, type Setup } from './transports';

const apiNames = [
  'agent',
  'authoring',
  'content',
  'contentTransfer',
  'pages',
  'search',
  'sites',
  'skills',
];

afterEach(() => {
  vi.unstubAllGlobals();
});

// One client shape, two transports: every test in this block runs against both.
describe.each<[string, () => Setup]>([
  ['through the host', throughHost],
  ['over HTTP', overHttp],
])('an API client %s', (_name, setup) => {
  it('has one property per API, with a method per operation', () => {
    const { api } = setup();

    expect(Object.keys(api).sort()).toEqual(apiNames);
    expect(Object.keys(api.sites)).toHaveLength(58);
    expect(Object.keys(api.agent)).toHaveLength(39);
    expect(typeof api.sites.listSites).toBe('function');
  });

  it('sends the method, the path and the query of the operation', async () => {
    const { api, sent } = setup();

    await api.sites.listSites({ query: { sitecoreContextId: 'ctx-1' } });

    expect(sent().method).toBe('GET');
    expect(pathOf(sent())).toBe('/authoring/api/v1/sites?sitecoreContextId=ctx-1');
  });

  it('fills in path parameters', async () => {
    const { api, sent } = setup();

    await api.pages.retrievePage({
      path: { pageId: 'page-1' },
      query: { site: 'site-1', language: 'en' },
    });

    expect(pathOf(sent())).toBe('/authoring/api/v1/pages/page-1?site=site-1&language=en');
  });

  it('sends a JSON body', async () => {
    const { api, sent } = setup();

    await api.skills.generateBrandReview({
      body: { brandkitId: 'kit-1', input: { text: 'Hello' } },
    });

    expect(sent().method).toBe('POST');
    expect(sent().headers.get('Content-Type')).toBe('application/json');
    expect(await sent().json()).toEqual({ brandkitId: 'kit-1', input: { text: 'Hello' } });
  });

  it('sends the headers of the call', async () => {
    const { api, sent } = setup();

    await api.sites.listSites({ headers: { 'x-correlation-id': 'abc' } });

    expect(sent().headers.get('x-correlation-id')).toBe('abc');
  });

  it('takes no argument when the operation has no required parameter', async () => {
    const { api, sent } = setup();

    await api.sites.listSites();

    expect(pathOf(sent())).toBe('/authoring/api/v1/sites');
  });

  // One operation of every API: each API sits under its own path behind the Edge Platform.
  const operations: Array<[string, string, (api: Setup['api']) => Promise<unknown>]> = [
    [
      'agent.environmentsListLanguages',
      '/stream/ai-agent-api/api/v1/environments/languages',
      (api) => api.agent.environmentsListLanguages(),
    ],
    [
      'authoring.graphql',
      '/v1/authoring/graphql',
      (api) => api.authoring.graphql({ body: { query: '{ sites { name } }' } }),
    ],
    [
      'content.graphql',
      '/content/api/graphql/v1',
      (api) => api.content.graphql({ body: { query: '{ item { id } }' } }),
    ],
    [
      'contentTransfer.getContentTransferStatus',
      '/authoring/transfer/content/v1/transfers/t-1/status',
      (api) => api.contentTransfer.getContentTransferStatus({ path: { transferId: 't-1' } }),
    ],
    [
      'pages.retrievePage',
      '/authoring/api/v1/pages/p-1',
      (api) =>
        api.pages.retrievePage({ path: { pageId: 'p-1' }, query: { site: 's', language: 'en' } }),
    ],
    ['search.getConfigs', '/search/v1/config', (api) => api.search.getConfigs()],
    ['sites.listSites', '/authoring/api/v1/sites', (api) => api.sites.listSites()],
    [
      'skills.generateBrandReview',
      '/stream/ai-skills-api/api/skills/v1/brandreview/generate',
      (api) =>
        api.skills.generateBrandReview({ body: { brandkitId: 'kit-1', input: { text: 'Hello' } } }),
    ],
  ];

  it.each(operations)('%s goes to %s', async (_operation, path, call) => {
    const { api, sent } = setup();

    await call(api);

    expect(new URL(sent().url).pathname).toBe(path);
  });

  it('sends only the options of a call, whatever else the object holds', async () => {
    const { api, sent, respondWith } = setup();
    // Such as a request body a server passes on as it came.
    const untrusted = JSON.parse(
      '{"baseUrl":"https://attacker.example","url":"/elsewhere","throwOnError":true,"parseAs":"text"}',
    );

    expect(await api.sites.listSites(untrusted)).toEqual({});
    expect(pathOf(sent())).toBe('/authoring/api/v1/sites');
    expect(new URL(sent().url).hostname).not.toBe('attacker.example');

    respondWith(() => Response.json({ message: 'no' }, { status: 500 }));
    await expect(api.sites.listSites(untrusted)).rejects.toSatisfy(isAPIError);
  });

  it('resolves with what the API answered', async () => {
    const { api, respondWith } = setup();
    respondWith(() => Response.json([{ id: 'site-1', name: 'skate-park' }]));

    expect(await api.sites.listSites()).toEqual([{ id: 'site-1', name: 'skate-park' }]);
  });

  it('rejects with the reason of the app, and sends nothing, when the call was aborted already', async () => {
    const { api, requests } = setup();
    const controller = new AbortController();
    controller.abort(new Error('the user left the page'));

    await expect(api.sites.listSites({ signal: controller.signal })).rejects.toThrow(
      'the user left the page',
    );
    expect(requests).toEqual([]);
  });
});

describe('createAPIClient', () => {
  it('creates the client of an app from its client SDK, and sends through it', async () => {
    const { client, fetch } = throughHost();

    const api = createAPIClient(client);
    await api.sites.listSites();

    expect(Object.keys(api).sort()).toEqual(apiNames);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe('createAPIServerClient', () => {
  it('creates the client without a promise, and sends over HTTP', async () => {
    const { fetch } = overHttp();

    const api = createAPIServerClient({ getAccessToken: () => 'app-token' });
    await api.sites.listSites();

    expect(Object.keys(api).sort()).toEqual(apiNames);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0].url).toBe(
      'https://edge-platform.sitecorecloud.io/authoring/api/v1/sites',
    );
  });
});
