import { describe, expect, it } from 'vitest';
import { code, migrateOne } from './harness.js';

describe('fields core 1.0 removed from the application context', () => {
  it('renames them on the result of application.context', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function contextIds(client: ClientSDK) {
        const res = await client.query('application.context');
        const preview = res.data?.resources?.[0].context.preview;
        const tenant = res.data?.MarketplaceAppTenantId;
        const first = res.data?.touchpoints?.[0].touchpointId;
        return { preview, tenant, first };
      }
    `;
    const output = migrateOne(input);

    expect(output).toContain('res?.resourceAccess?.[0].context.preview');
    expect(output).toContain('res?.marketplaceAppTenantId');
    expect(output).toContain('res?.extensionPoints?.[0].extensionPointId');
    expect(output).not.toMatch(/\bresources\b|\btouchpoints\b|touchpointId|MarketplaceAppTenantId/);
  });

  it('renames them on a value typed with the SDK type, also in destructuring and with brackets', () => {
    const input = code`
      import type { ApplicationContext } from '@sitecore-marketplace-sdk/core';
      import type { ApplicationRuntimeContext } from '@sitecore-marketplace-sdk/core';

      export function read(ctx: ApplicationContext, runtime: ApplicationRuntimeContext | undefined) {
        const { resources, touchpoints: points } = ctx;
        return [resources, points, ctx['resources'], runtime?.resources, runtime!.touchpoints];
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import type { ApplicationContext } from '@sitecore-marketplace-sdk/core';
      import type { ApplicationRuntimeContext } from '@sitecore-marketplace-sdk/core';

      export function read(ctx: ApplicationContext, runtime: ApplicationRuntimeContext | undefined) {
        const { resourceAccess: resources, extensionPoints: points } = ctx;
        return [resources, points, ctx['resourceAccess'], runtime?.resourceAccess, runtime!.extensionPoints];
      }
    `);
  });

  it('leaves the same field names on objects of the app alone', () => {
    const input = code`
      import type { ApplicationContext } from '@sitecore-marketplace-sdk/client';

      interface Inventory {
        resources: string[];
        touchpoints: number;
        touchpointId: string;
        MarketplaceAppTenantId: string;
      }

      export function own(inventory: Inventory, anything: any, ctx: ApplicationContext) {
        const { resources } = inventory;
        return [resources, inventory.touchpoints, inventory.touchpointId, inventory.MarketplaceAppTenantId, anything.resources, ctx.id];
      }
    `;
    expect(migrateOne(input)).toBe(input);
  });

  it('flags the error codes that are gone', () => {
    const input = code`
      import { ErrorCode } from '@sitecore-marketplace-sdk/client';

      export function isOffline(error: { code?: string }) {
        return error.code === ErrorCode.CONNECTION_ERROR || error.code === ErrorCode.TIMEOUT;
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ErrorCode } from '@sitecore-marketplace-sdk/client';

      export function isOffline(error: { code?: string }) {
        // TODO(v1): ErrorCode.CONNECTION_ERROR is removed in 1.0: no SDK version ever raised it. Remove this check.
        return error.code === ErrorCode.CONNECTION_ERROR || error.code === ErrorCode.TIMEOUT;
      }
    `);
  });
});
