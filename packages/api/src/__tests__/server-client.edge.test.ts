// @vitest-environment edge-runtime
import { describe, expect, it, vi } from 'vitest';

import { createAPIServerClient } from '../server';

// An edge runtime (Vercel Edge, Cloudflare Workers) has fetch, Request and Response, but no
// Node.js APIs such as process.env. The server client must work there with what the app passes.
describe('the server client in an edge runtime', () => {
  it('runs in the edge runtime', () => {
    expect((globalThis as { EdgeRuntime?: string }).EdgeRuntime).toBe('edge-runtime');
  });

  it('sends a call, refreshes the token after a 401 and retries a 503', async () => {
    const answers = [401, 503, 200];
    const fetch = vi.fn(async (_request: Request) => {
      const status = answers.shift() ?? 200;
      return new Response(JSON.stringify(status === 200 ? { data: ['site'] } : {}), {
        status,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '0' },
      });
    });
    // The app keeps its token, and replaces it when asked to.
    let token = 'old';
    const getAccessToken = vi.fn((request?: { forceRefresh?: boolean }) => {
      if (request?.forceRefresh) token = 'new';
      return token;
    });
    const api = createAPIServerClient({ getAccessToken, fetch });

    await expect(api.sites.listSites({ query: { sitecoreContextId: 'ctx' } })).resolves.toEqual({
      data: ['site'],
    });

    expect(fetch.mock.calls.map(([request]) => request.headers.get('Authorization'))).toEqual([
      'Bearer old',
      'Bearer new',
      'Bearer new',
    ]);
    expect(fetch.mock.calls[0][0].url).toBe(
      'https://edge-platform.sitecorecloud.io/authoring/api/v1/sites?sitecoreContextId=ctx',
    );
  });
});
