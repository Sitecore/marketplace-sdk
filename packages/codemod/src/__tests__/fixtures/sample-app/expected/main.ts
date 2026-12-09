// A small app on SDK 0.x that uses only the client and core, in the shapes the 0.x README shows.
// The codemod must turn it into code that compiles against the 1.0 client.
import {
  ClientSDK,
  type ApplicationContext,
  type ContentFieldsUpdatedData,
  type PagesContext,
  type PagesHostState,
  type HostUserInfo,
} from '@sitecore-marketplace-sdk/client';
import { AllowedExtensionPoints, type ApplicationExtensionPointContext, type AppPermissions } from '@sitecore-marketplace-sdk/core';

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

const isPanel = (point: ApplicationExtensionPointContext) => point.extensionPointId === AllowedExtensionPoints.xmcPagesContextPanel;
const sandbox = (permissions: AppPermissions | undefined) => permissions?.iframe?.sandbox ?? [];
const userName = (user: HostUserInfo | undefined) => user?.name ?? 'unknown';

function readContext(context: ApplicationContext) {
  view.previewContextId = context.resourceAccess?.[0]?.context.preview;
  view.panel = (context.extensionPoints ?? []).some(isPanel);
  return [context.marketplaceAppTenantId, ...sandbox(context.permissions)];
}

export async function start(navigate: (path: string) => void): Promise<ClientSDK> {
  const client = await ClientSDK.init({
    target: window.parent,
  });
  client.on('pages.context', render);
  client.on('host.route', ({ route }) => navigate(route));

  // Requests: the result object of 0.x.
  let app;
  try {
    app = await client.query('application.context');
  } catch (error) {
    showError(error);
    return client;
  }
  readContext(app!);

  let state;
  try {
    state = await client.query('host.state');
  } catch (caught) {
    const error = caught as Error;
    showError(error.message);
  }
  const hostState = state as PagesHostState | undefined;
  view.user = userName(hostState?.userInfo);

  try {
    const urlState = await client.query('application.urlState');
    view.errors.push(JSON.stringify(urlState?.state ?? null));
  } catch (urlStateError) {
    showError(urlStateError);
  }

  // Live values and events.
  // TODO(v1): watch() returns at once, and the handler gets the current value when the host answers. In 0.x the await waited for that value: code below this line that needs it belongs in the handler.
  const subscription = client.watch('pages.context', render, { onError: showError });
  const offFields = client.on('pages.content.fieldsUpdated', (data: ContentFieldsUpdatedData) => {
    view.fields += data.fields.length;
  });

  // Changes, and the route.
  await client.mutate('application.urlState', {
    params: { state: { tab: 'seo' } },
  }).catch((error) => {
    showError(error);
    throw error;
  });
  client.setRoute('/settings');

  window.addEventListener('pagehide', () => {
    subscription?.();
    offFields();
    client.destroy();
  });
  return client;
}
