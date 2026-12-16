import { describe, expect, it } from 'vitest';
import { code, migrateOne } from './harness.js';

describe('renamed and removed exports', () => {
  it('renames the touchpoint names of core, where they are imported and where they are used', () => {
    const input = code`
      import { AllowedTouchpoints, type ApplicationTouchpointContext } from '@sitecore-marketplace-sdk/core';
      import type { ApplicationTouchpointMetaContext, Permissions } from '@sitecore-marketplace-sdk/core';

      export const isPanel = (point: ApplicationTouchpointContext) =>
        point.touchpointId === AllowedTouchpoints.xmcPagesContextPanel;
      export const meta = (point: ApplicationTouchpointContext): ApplicationTouchpointMetaContext[] => point.meta ?? [];
      export const sandbox = (permissions: Permissions) => permissions.iframe?.sandbox;
      export const points = { AllowedTouchpoints };
    `;
    expect(migrateOne(input)).toBe(code`
      import { AllowedExtensionPoints, type ApplicationExtensionPointContext } from '@sitecore-marketplace-sdk/core';
      import type { ApplicationExtensionPointMetaContext, AppPermissions } from '@sitecore-marketplace-sdk/core';

      export const isPanel = (point: ApplicationExtensionPointContext) =>
        point.extensionPointId === AllowedExtensionPoints.xmcPagesContextPanel;
      export const meta = (point: ApplicationExtensionPointContext): ApplicationExtensionPointMetaContext[] => point.meta ?? [];
      export const sandbox = (permissions: AppPermissions) => permissions.iframe?.sandbox;
      export const points = { AllowedTouchpoints: AllowedExtensionPoints };
    `);
  });

  it('keeps a local alias, and drops an import that would be there twice', () => {
    const input = code`
      import { Permissions as SdkPermissions, AllowedTouchpoints, AllowedExtensionPoints } from '@sitecore-marketplace-sdk/core';

      export const allowed = (permissions: SdkPermissions) => permissions.iframe?.allow;
      export const same = AllowedTouchpoints.standalone === AllowedExtensionPoints.standalone;
    `;
    expect(migrateOne(input)).toBe(code`
      import { AppPermissions as SdkPermissions, AllowedExtensionPoints } from '@sitecore-marketplace-sdk/core';

      export const allowed = (permissions: SdkPermissions) => permissions.iframe?.allow;
      export const same = AllowedExtensionPoints.standalone === AllowedExtensionPoints.standalone;
    `);
  });

  it('renames through a namespace import', () => {
    const input = code`
      import * as core from '@sitecore-marketplace-sdk/core';

      export const standalone: core.AllowedTouchpoints = core.AllowedTouchpoints.standalone;
    `;
    expect(migrateOne(input)).toBe(code`
      import * as core from '@sitecore-marketplace-sdk/core';

      export const standalone: core.AllowedExtensionPoints = core.AllowedExtensionPoints.standalone;
    `);
  });

  it('leaves a type of the app with the same name alone', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      interface Permissions {
        canEdit: boolean;
      }
      enum AllowedTouchpoints {
        email = 'email',
      }
      type QueryResult = { rows: string[] };

      export const check = (client: ClientSDK, permissions: Permissions, result: QueryResult) =>
        [client, permissions.canEdit, AllowedTouchpoints.email, result.rows];
    `;
    expect(migrateOne(input)).toBe(input);
  });

  it('renames the host state types of the client', () => {
    const input = code`
      import type {
        HostState,
        XmcPagesContextViewHostState,
        XmcPagesContextViewTenantInfo,
        XmcPagesContextViewUserInfo,
      } from '@sitecore-marketplace-sdk/client';

      export type State = HostState<'xmc:pages-contextview'>;
      export type Any = HostState;
      export const tenant = (state: XmcPagesContextViewHostState): XmcPagesContextViewTenantInfo | undefined =>
        state.xmCloudTenantInfo;
      export const user = (state: State): XmcPagesContextViewUserInfo | undefined => state.userInfo;
    `;
    expect(migrateOne(input)).toBe(code`
      import type {
        HostState,
        PagesHostState,
        HostTenantInfo,
        HostUserInfo,
      } from '@sitecore-marketplace-sdk/client';

      export type State = PagesHostState;
      export type Any = HostState;
      export const tenant = (state: PagesHostState): HostTenantInfo | undefined =>
        state.xmCloudTenantInfo;
      export const user = (state: State): HostUserInfo | undefined => state.userInfo;
    `);
  });

  it('flags the exports that are gone, and a HostState argument without a new name', () => {
    const input = code`
      import type { AppType, HostState, QueryResult, SubscribeOptions } from '@sitecore-marketplace-sdk/client';
      import { objectToJsonArrayBuffer } from '@sitecore-marketplace-sdk/client';
      import type { IframeMetadata } from '@sitecore-marketplace-sdk/core';

      export type Portal = HostState<'portal'>;
      export type Used = [AppType, QueryResult<'host.state'>, SubscribeOptions<'pages.content.fieldsUpdated'>, IframeMetadata];
      export const body = objectToJsonArrayBuffer({});
    `;
    expect(migrateOne(input)).toBe(code`
      // TODO(v1): AppType is removed in 1.0. HostState is keyed by AllowedExtensionPoints.
      // TODO(v1): QueryResult is removed in 1.0. query() returns the data itself and throws a CoreError on failure.
      // TODO(v1): SubscribeOptions is removed in 1.0. client.on(event, handler) takes the handler directly.
      import type { AppType, HostState, QueryResult, SubscribeOptions } from '@sitecore-marketplace-sdk/client';
      // TODO(v1): objectToJsonArrayBuffer is removed in 1.0. It has no replacement.
      import { objectToJsonArrayBuffer } from '@sitecore-marketplace-sdk/client';
      // TODO(v1): IframeMetadata is removed in 1.0. It has no replacement.
      import type { IframeMetadata } from '@sitecore-marketplace-sdk/core';

      // TODO(v1): HostState no longer takes an app type. Use HostState<AllowedExtensionPoints.…>, or a named type such as PagesHostState.
      export type Portal = HostState<'portal'>;
      export type Used = [AppType, QueryResult<'host.state'>, SubscribeOptions<'pages.content.fieldsUpdated'>, IframeMetadata];
      export const body = objectToJsonArrayBuffer({});
    `);
  });
});
