import { describe, expectTypeOf, test } from 'vitest';
import type {
  AllowedExtensionPoints,
  ClientSDK,
  FullscreenHostState,
  HostState,
  HostStateMap,
  HostTenantInfo,
  HostUserInfo,
  NavBarItem,
  NavbarItemsProps,
  PagesContext,
  PagesContextPageInfo,
  PagesContextSiteInfo,
  PagesHostState,
  QueryKey,
  QueryMap,
  SiteContext,
  StandaloneHostState,
} from '../index';
import type * as publicApi from '../index';

/** `true` when a type accepts any property name, as the 0.x types did. */
type HasIndexSignature<T> = string extends keyof T ? true : false;

declare const client: ClientSDK;

describe('host state', () => {
  test('has one type per extension point, keyed by the extension point’s value', () => {
    // Every extension point has an entry, and nothing else has.
    expectTypeOf<keyof HostStateMap>().toEqualTypeOf<`${AllowedExtensionPoints}`>();

    expectTypeOf<HostState<'standalone'>>().toEqualTypeOf<StandaloneHostState>();
    expectTypeOf<HostState<'xmc:fullscreen'>>().toEqualTypeOf<FullscreenHostState>();
    expectTypeOf<HostState<'xmc:dashboardblocks'>>().toEqualTypeOf<FullscreenHostState>();
    expectTypeOf<HostState<'xmc:pages:contextpanel'>>().toEqualTypeOf<PagesHostState>();
    expectTypeOf<HostState<'xmc:pages:customfield'>>().toEqualTypeOf<PagesHostState>();
    expectTypeOf<HostState<AllowedExtensionPoints.xmcPagesContextPanel>>().toEqualTypeOf<PagesHostState>();
  });

  test('is what host.state answers: the state of any extension point', () => {
    expectTypeOf<QueryMap['host.state']['response']>().toEqualTypeOf<HostState>();
    expectTypeOf<HostState>().toEqualTypeOf<StandaloneHostState | FullscreenHostState | PagesHostState>();
    expectTypeOf(client.query('host.state')).resolves.toEqualTypeOf<HostState>();
  });

  test('rejects the 0.x app types', () => {
    // @ts-expect-error not an extension point: it was an AppType of 0.x
    expectTypeOf<HostState<'xmc:pages-contextview'>>();
    // @ts-expect-error not an extension point
    expectTypeOf<HostState<'portal'>>();
  });

  test('declares its fields: a field it does not have is a compile error', () => {
    expectTypeOf<HasIndexSignature<PagesHostState>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<HostTenantInfo>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<HostUserInfo>>().toEqualTypeOf<false>();

    const state = {} as PagesHostState;
    expectTypeOf(state.organizationId).toEqualTypeOf<string | undefined>();
    expectTypeOf(state.xmCloudTenantInfo?.environmentId).toEqualTypeOf<string | undefined>();
    expectTypeOf(state.userInfo?.email).toEqualTypeOf<string | undefined>();
    expectTypeOf(state.userInfo?.['https://auth.sitecorecloud.io/claims/org_id']).toEqualTypeOf<string | undefined>();
    // @ts-expect-error a typo of organizationId
    void state.organisationId;
    // @ts-expect-error the dead 0.x host state had it; no host sends it
    void state.environment;
    // @ts-expect-error not a field of the tenant
    void state.xmCloudTenantInfo?.tenantId;
  });
});

describe('names that 1.0 removes', () => {
  test('are no longer exported', () => {
    // @ts-expect-error removed in 1.0: extension points replaced app types
    expectTypeOf<publicApi.AppType>();
    // @ts-expect-error renamed in 1.0: PagesHostState
    expectTypeOf<publicApi.XmcPagesContextViewHostState>();
    // @ts-expect-error renamed in 1.0: HostTenantInfo
    expectTypeOf<publicApi.XmcPagesContextViewTenantInfo>();
    // @ts-expect-error renamed in 1.0: HostUserInfo
    expectTypeOf<publicApi.XmcPagesContextViewUserInfo>();
    // @ts-expect-error removed in 1.0: no host answers with it
    expectTypeOf<publicApi.XmcXmAppsHostState>();
    // @ts-expect-error removed in 1.0: nothing used it
    expectTypeOf<publicApi.ApplicationMetadata>();
    // @ts-expect-error removed in 1.0: nothing used it
    expectTypeOf<typeof publicApi.objectToJsonArrayBuffer>();
    // @ts-expect-error removed in 1.0: the API package replaces the 0.x modules
    expectTypeOf<publicApi.SDKModule>();
  });

  test('init() has no modules option', () => {
    expectTypeOf<publicApi.ClientSDKInitConfig>().not.toHaveProperty('modules');
  });

  test('host.user is not a query', () => {
    expectTypeOf<Extract<QueryKey, 'host.user'>>().toBeNever();
    expectTypeOf<QueryKey>().toEqualTypeOf<
      'host.state' | 'pages.context' | 'application.context' | 'site.context' | 'application.urlState'
    >();
    // @ts-expect-error removed in 1.0: use host.state or application.context
    client.query('host.user');
  });
});

describe('types used in public signatures', () => {
  test('can be imported', () => {
    expectTypeOf<QueryMap['site.context']['response']>().toEqualTypeOf<SiteContext>();
    expectTypeOf<NonNullable<PagesContext['pageInfo']>>().toEqualTypeOf<PagesContextPageInfo>();
    expectTypeOf<NonNullable<PagesContext['siteInfo']>>().toEqualTypeOf<PagesContextSiteInfo>();
    expectTypeOf<NavbarItemsProps['menu']>().toEqualTypeOf<NavBarItem[]>();
  });

  test('a top-bar icon is a string: a DOM element can’t be sent to the host', () => {
    expectTypeOf<NavBarItem['icon']>().toEqualTypeOf<string | undefined>();
    const item: NavBarItem = { label: 'Home', icon: 'https://app.example.com/home.svg' };
    void item;
    // @ts-expect-error an element is not a string
    const withElement: NavBarItem = { label: 'Home', icon: document.createElement('img') };
    void withElement;
  });

  test('getValue() resolves with a string', () => {
    expectTypeOf(client.getValue()).resolves.toBeString();
    expectTypeOf(client.getPageHTML()).resolves.toBeString();
  });
});

describe('the Pages and site context types', () => {
  test('accept only the fields they declare', () => {
    expectTypeOf<HasIndexSignature<PagesContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<PagesContextPageInfo>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<PagesContextSiteInfo>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<SiteContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<SiteContext['siteInfo']>>>().toEqualTypeOf<false>();

    const context = {} as PagesContext;
    expectTypeOf(context.pageInfo?.displayName).toEqualTypeOf<string | undefined>();
    expectTypeOf(context.siteInfo?.supportedLanguages).toEqualTypeOf<string[] | undefined>();
    // @ts-expect-error a typo of displayName
    void context.pageInfo?.dispalyName;
    // @ts-expect-error not a field of the context
    void context.page;
    // @ts-expect-error not a field of the page's template
    void context.pageInfo?.template?.fields;
  });

  test('declare the fields Pages sends that 0.x left to the index signature', () => {
    const context = {} as PagesContext;
    expectTypeOf(context.pageInfo?.hasPresentation).toEqualTypeOf<boolean | undefined>();
    expectTypeOf(context.pageInfo?.templateId).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(context.siteInfo?.hostnames).toEqualTypeOf<string[] | undefined>();
    expectTypeOf(context.siteInfo?.scheme).toEqualTypeOf<string | undefined>();
    expectTypeOf(context.siteInfo?.targetHostname).toEqualTypeOf<string | undefined>();
    expectTypeOf(context.siteInfo?.renderingHostName).toEqualTypeOf<string | undefined>();
    expectTypeOf(context.siteInfo?.mediaRoot).toEqualTypeOf<string | undefined>();
  });

  test('type a part whose shape is not described as unknown, not any', () => {
    const page = {} as PagesContextPageInfo;
    expectTypeOf(page.fields).toBeUnknown();
    expectTypeOf(page.workflow).toBeUnknown();
    expectTypeOf(page.ancestors).toBeUnknown();
    expectTypeOf(page.insertOptions).toBeUnknown();
    expectTypeOf(({} as PagesContextSiteInfo).hosts).toBeUnknown();
  });
});
