// A small app on SDK 0.x that uses only the client and core, in the shapes the 0.x README shows.
// The codemod must turn it into code that compiles against the 1.0 client.
import {
  ClientSDK,
  type ApplicationContext,
  type ContentFieldsUpdatedData,
  type PagesContext,
  type XmcPagesContextViewHostState,
  type XmcPagesContextViewUserInfo,
} from '@sitecore-marketplace-sdk/client';
import { AllowedTouchpoints, type ApplicationTouchpointContext, type Permissions } from '@sitecore-marketplace-sdk/core';

export interface View {
  page?: string;
  site?: string;
  user?: string;
  previewContextId?: string;
  panel: boolean;
  fields: number;
  errors: string[];
}

const view: View = { panel: false, fields: 0, errors: [] };

function render(context: PagesContext) {
  view.page = context.pageInfo?.id;
  view.site = context.siteInfo?.name;
}

function showError(error: unknown) {
  view.errors.push(error instanceof Error ? error.message : String(error));
}

const isPanel = (point: ApplicationTouchpointContext) => point.touchpointId === AllowedTouchpoints.xmcPagesContextPanel;
const sandbox = (permissions: Permissions | undefined) => permissions?.iframe?.sandbox ?? [];
const userName = (user: XmcPagesContextViewUserInfo | undefined) => user?.name ?? 'unknown';

function readContext(context: ApplicationContext) {
  view.previewContextId = context.resources?.[0]?.context.preview;
  view.panel = (context.touchpoints ?? []).some(isPanel);
  return [context.MarketplaceAppTenantId, ...sandbox(context.permissions)];
}

export async function start(navigate: (path: string) => void): Promise<ClientSDK> {
  const client = await ClientSDK.init({
    target: window.parent,
    events: {
      onPageContextUpdate: render,
      onRouteUpdate: (route) => navigate(route),
    },
  });

  // Requests: the result object of 0.x.
  const app = await client.query('application.context');
  if (app.isError) {
    showError(app.error);
    return client;
  }
  readContext(app.data!);

  const { data: state, error } = await client.query('host.state');
  if (error) showError(error.message);
  const hostState = state as XmcPagesContextViewHostState | undefined;
  view.user = userName(hostState?.userInfo);

  try {
    const urlState = await client.query('application.urlState');
    view.errors.push(JSON.stringify(urlState.data?.state ?? null));
  } catch (urlStateError) {
    showError(urlStateError);
  }

  // Live values and events.
  const subscription = await client.query('pages.context', {
    subscribe: true,
    onSuccess: render,
    onError: showError,
  });
  const offFields = client.subscribe('pages.content.fieldsUpdated', {
    onData: (data: ContentFieldsUpdatedData) => {
      view.fields += data.fields.length;
    },
  });

  // Changes, and the route.
  await client.mutate('application.urlState', {
    params: { state: { tab: 'seo' } },
    onError: showError,
  });
  await client.emitRouteEvent('/settings');

  window.addEventListener('pagehide', () => {
    subscription.unsubscribe?.();
    offFields();
    client.destroy();
  });
  return client;
}
