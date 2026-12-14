import { describe, expectTypeOf, test } from 'vitest';
import type {
  AppPermissions,
  ApplicationContext,
  ApplicationCredentialContext,
  ApplicationExtensionPointContext,
  ApplicationExtensionPointMetaContext,
  ApplicationResourceContext,
  ApplicationRuntimeContext,
  DeveloperInfo,
  IFramePermission,
} from '../index';

/** `true` when a type accepts any property name, as the 0.x context types did. */
type HasIndexSignature<T> = string extends keyof T ? true : false;

declare const ctx: ApplicationContext;
declare const runtime: ApplicationRuntimeContext;

describe('application context types', () => {
  test('the deprecated fields no longer compile', () => {
    // @ts-expect-error removed in 1.0: use resourceAccess
    void ctx.resources;
    // @ts-expect-error removed in 1.0: use extensionPoints
    void ctx.touchpoints;
    // @ts-expect-error removed in 1.0: use resourceAccess
    void runtime.resources;
    // @ts-expect-error removed in 1.0: use extensionPoints
    void runtime.touchpoints;

    expectTypeOf(ctx.resourceAccess).toEqualTypeOf<ApplicationResourceContext[] | undefined>();
    expectTypeOf(ctx.extensionPoints).toEqualTypeOf<
      ApplicationExtensionPointContext[] | undefined
    >();
    expectTypeOf(ctx.resourceAccess![0].context.preview).toBeString();
  });

  test('a field the types do not declare is a compile error', () => {
    // @ts-expect-error a typo of resourceAccess
    void ctx.resourceAcces;
    // @ts-expect-error not a field of an extension point
    void ctx.extensionPoints?.[0].touchpointId;
    // @ts-expect-error not a field of the iframe permissions
    void ctx.permissions?.iframe?.sandbx;

    expectTypeOf<HasIndexSignature<ApplicationContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<ApplicationRuntimeContext>>().toEqualTypeOf<false>();
    expectTypeOf<
      HasIndexSignature<ApplicationRuntimeContext['application']>
    >().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<ApplicationExtensionPointContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<ApplicationExtensionPointMetaContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<ApplicationResourceContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<AppPermissions>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<IFramePermission>>().toEqualTypeOf<false>();
  });

  test('the tenant ID is named as the host sends it', () => {
    expectTypeOf(ctx.marketplaceAppTenantId).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(runtime.marketplaceAppTenantId).toEqualTypeOf<string | null | undefined>();
    // @ts-expect-error renamed to marketplaceAppTenantId
    void ctx.MarketplaceAppTenantId;
    // @ts-expect-error renamed to marketplaceAppTenantId
    void runtime.MarketplaceAppTenantId;
  });

  test('credentials expose linked tenants for each declared ref', () => {
    expectTypeOf<ApplicationContext['credentials']>().toEqualTypeOf<
      ApplicationCredentialContext[] | undefined
    >();
    expectTypeOf<ApplicationRuntimeContext['credentials']>().toEqualTypeOf<
      ApplicationCredentialContext[] | undefined
    >();
    expectTypeOf<ApplicationCredentialContext['ref']>().toEqualTypeOf<string>();
    expectTypeOf<ApplicationCredentialContext['required']>().toEqualTypeOf<boolean>();
    expectTypeOf<ApplicationCredentialContext['linkedTenants']>().toEqualTypeOf<string[]>();

    // @ts-expect-error the old boolean is not part of the credential contract
    void ctx.credentials?.[0].linked;
    expectTypeOf<HasIndexSignature<ApplicationCredentialContext>>().toEqualTypeOf<false>();
  });

  test('permissions use AppPermissions, and the context carries the developer', () => {
    expectTypeOf(ctx.permissions).toEqualTypeOf<AppPermissions | undefined>();
    expectTypeOf(runtime.permissions).toEqualTypeOf<AppPermissions | undefined>();
    expectTypeOf(ctx.developer).toEqualTypeOf<DeveloperInfo | null | undefined>();
  });

  test('fields the registry sends as null when empty say so', () => {
    expectTypeOf(ctx.iconUrl).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(ctx.state).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(ctx.extensionPoints![0].route).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(runtime.application.iconUrl).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(runtime.application.state).toEqualTypeOf<string | null>();
    expectTypeOf(runtime.developer).toEqualTypeOf<DeveloperInfo | null | undefined>();

    // A host never starts an app without its URL, and lists the host leaves out are missing,
    // not null.
    expectTypeOf(ctx.url).toEqualTypeOf<string>();
    expectTypeOf(ctx.resourceAccess).toEqualTypeOf<ApplicationResourceContext[] | undefined>();

    // What the registry sends for an app with no icon, state, tenant, route or developer.
    const empty: ApplicationContext = {
      id: 'app',
      url: 'https://app.example.com',
      iconUrl: null,
      state: null,
      marketplaceAppTenantId: null,
      developer: null,
      extensionPoints: [{ extensionPointId: 'xmc:dashboardblocks', route: null }],
    };
    void empty;
  });

  test('the deprecated and dead names are no longer exported', () => {
    // @ts-expect-error removed in 1.0: use AllowedExtensionPoints
    expectTypeOf<import('../index').AllowedTouchpoints>().toBeAny();
    // @ts-expect-error removed in 1.0: use ApplicationExtensionPointContext
    expectTypeOf<import('../index').ApplicationTouchpointContext>().toBeAny();
    // @ts-expect-error removed in 1.0: use ApplicationExtensionPointMetaContext
    expectTypeOf<import('../index').ApplicationTouchpointMetaContext>().toBeAny();
    // @ts-expect-error renamed to AppPermissions
    expectTypeOf<import('../index').Permissions>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').MessageHandler>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').HandshakeResponse>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').IframeMetadata>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').BaseHostSchema>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').SecurityConfig>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').PortalSchema>().toBeAny();
    // @ts-expect-error removed in 1.0
    expectTypeOf<import('../index').AdditionalData>().toBeAny();
  });
});
