// A small app on SDK 0.x that calls Sitecore APIs, in the shapes the 0.x READMEs of xmc and ai
// show: in the browser through the XMC and AI modules, and on a server with
// experimental_createXMCClient. The codemod must turn it into code that compiles against the 1.0
// client and API packages.
import { ClientSDK } from '@sitecore-marketplace-sdk/client';
import { createAPIClient, type Sites } from '@sitecore-marketplace-sdk/api';
import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

export interface View {
  sites: string[];
  home?: string;
  review?: unknown;
  errors: string[];
}

const view: View = { sites: [], errors: [] };

function showError(error: unknown) {
  view.errors.push(error instanceof Error ? error.message : String(error));
}

const siteName = (site: Sites.Site) => site.name ?? 'unnamed';

export async function start(sitecoreContextId: string): Promise<ClientSDK> {
  const client = await ClientSDK.init({
    target: window.parent,
  });
  const api = createAPIClient(client);

  try {
    // A read is a query, with the HTTP result in .data.
    const sites = await api.sites.listSites({ query: { sitecoreContextId } });
    view.sites = (sites ?? []).map(siteName);

    // A GraphQL read is a mutation, because the operation is a POST. It resolves with the HTTP result.
    const data = await api.content.graphql({
      query: { sitecoreContextId },
      body: { query: '{ item(path: "/sitecore/content/home", language: "en") { name } }' },
    });
    view.home = JSON.stringify(data?.data ?? null);
  } catch (error) {
    showError(error);
  }
  return client;
}

export async function review(client: ClientSDK, brandkitId: string, text: string) {
  try {
    const result = await createAPIClient(client).skills.generateBrandReview({ body: { brandkitId, input: { text } } });
    view.review = result;
  } catch (error) {
    showError(error);
  }
}

// On a server, such as a route handler, with the app's own token.
export async function siteNames(getAccessToken: () => Promise<string>, sitecoreContextId: string) {
  const xmc = createAPIServerClient({ getAccessToken });
  try {
    const data = await xmc.sites.listSites({ query: { sitecoreContextId } });
    return (data ?? []).map(siteName);
  } catch (error) {
    showError(error);
    return [];
  }
}
