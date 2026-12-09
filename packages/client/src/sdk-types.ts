import type {
  AllowedExtensionPoints,
  ApplicationContext,
  PagesContextParams,
  EventName,
  PagesContext,
  UrlStateGetResponse,
  UrlStateSetPayload,
  UrlStateSetResponse,
} from '@sitecore-marketplace-sdk/core';

// Re-export the events, their payloads and the Pages context types from core
export type {
  ContentLayoutUpdatedData,
  ContentFieldsUpdatedData,
  EventMap,
  EventName,
  HostRouteEventData,
  PagesContext,
  PagesContextPageInfo,
  PagesContextSiteInfo,
} from '@sitecore-marketplace-sdk/core';
export { AllowedExtensionPoints } from '@sitecore-marketplace-sdk/core';

// --- Host state: what `client.query('host.state')` answers ---

/**
 * The signed-in user, as the host knows them: the claims of the user's Sitecore Cloud identity.
 * Every field is optional; a host sends the claims it has.
 */
export interface HostUserInfo {
  name?: string;
  given_name?: string;
  family_name?: string;
  middle_name?: string;
  nickname?: string;
  preferred_username?: string;
  profile?: string;
  picture?: string;
  website?: string;
  email?: string;
  email_verified?: boolean;
  gender?: string;
  birthdate?: string;
  zoneinfo?: string;
  locale?: string;
  phone_number?: string;
  phone_number_verified?: boolean;
  address?: string;
  updated_at?: string;
  sub?: string;
  /** The region of the user's organization */
  sc_org_region?: string;
  sc_sys_id?: string;
  'https://auth.sitecorecloud.io/claims/org_id'?: string;
  'https://auth.sitecorecloud.io/claims/org_name'?: string;
  'https://auth.sitecorecloud.io/claims/org_display_name'?: string;
  'https://auth.sitecorecloud.io/claims/org_type'?: string;
  'https://auth.sitecorecloud.io/claims/tenant_id'?: string;
  'https://auth.sitecorecloud.io/claims/tenant_name'?: string;
  'https://auth.sitecorecloud.io/claims/roles'?: string[];
}

/** The SitecoreAI tenant the host works on. */
export interface HostTenantInfo {
  url?: string;
  gqlEndpointUrl?: string;
  cdpEmbeddedTenantId?: string;
  aiEmbeddedTenantID?: string;
  customerEnvironmentType?: string;
  environmentId?: string;
  environmentName?: string;
  projectId?: string;
  projectName?: string;
  regionCode?: string;
}

/** The host state at the `standalone` extension point, in the Cloud Portal. */
export interface StandaloneHostState {
  organizationId?: string;
  userInfo?: HostUserInfo;
}

/** The host state at the `xmc:fullscreen` and `xmc:dashboardblocks` extension points, in SitecoreAI. */
export interface FullscreenHostState {
  organizationId?: string;
  xmCloudTenantInfo?: HostTenantInfo;
  userInfo?: HostUserInfo;
}

/** The host state at the `xmc:pages:contextpanel` and `xmc:pages:customfield` extension points, in Pages. */
export interface PagesHostState {
  organizationId?: string;
  xmCloudTenantInfo?: HostTenantInfo;
  userInfo?: HostUserInfo;
}

/**
 * The host state of each extension point, keyed by the extension point's value
 * (`AllowedExtensionPoints`).
 */
export interface HostStateMap {
  standalone: StandaloneHostState;
  'xmc:fullscreen': FullscreenHostState;
  'xmc:pages:contextpanel': PagesHostState;
  'xmc:pages:customfield': PagesHostState;
  'xmc:dashboardblocks': FullscreenHostState;
}

/**
 * What `client.query('host.state')` answers. An app that knows where it runs names the extension
 * point: `HostState<AllowedExtensionPoints.xmcPagesContextPanel>`, or
 * `HostState<'xmc:pages:contextpanel'>`, is `PagesHostState`. Without one it is the state of any
 * extension point.
 */
export type HostState<
  E extends AllowedExtensionPoints | `${AllowedExtensionPoints}` = AllowedExtensionPoints,
> = HostStateMap[`${E}`];

// --- Top bar ---

/** One item of the app's menu in the top bar of the Cloud Portal. */
export interface NavBarItem {
  label: string;
  /** The app route the host sends back in the `host.route` event when the user picks the item */
  link?: string;
  /** The URL of the item's icon. It travels to the host as text, so it can't be a DOM element. */
  icon?: string;
  subMenu?: NavBarItem[];
}

/** The app's items for the top bar of the Cloud Portal: the `navbarItems` option. */
export interface NavbarItemsProps {
  appLogo: string;
  appName: string;
  menu: NavBarItem[];
  helpLinks: NavBarItem[];
}

// --- Sites and Pages types ---

/** What `client.query('site.context')` answers. */
export interface SiteContext {
  siteInfo: {
    siteId: string;
    name: string;
    displayName: string;
    url: string;
    hosts: {
      id: string;
      name: string;
      languageSettings: {
        defaultLanguage: string;
      };
    }[];
  } | null;
}

// --- Static mappings for queries and mutations ---

export interface QueryMap {
  /** The host's own information: the organization, the tenant and the signed-in user. */
  'host.state': {
    params: void;
    response: HostState;
  };
  'pages.context': {
    params: void;
    response: PagesContext;
  };
  'application.context': {
    params: void;
    response: ApplicationContext;
  };
  'site.context': {
    params: void;
    response: SiteContext;
  };
  /**
   * Current URL state of this app instance, or `null`. Always asks the host for its latest value.
   */
  'application.urlState': {
    params: void;
    response: UrlStateGetResponse;
  };
}

export interface MutationMap {
  'pages.reloadCanvas': {
    params: void;
    response: void;
  };
  'pages.context': {
    params: PagesContextParams;
    response: void;
  };
  /**
   * Saves this app instance's state in the host URL. `state: null` clears it.
   * Resolves once the host has stored the value.
   */
  'application.urlState': {
    params: UrlStateSetPayload;
    response: UrlStateSetResponse;
  };
}

// Utility types for keys
export type QueryKey = keyof QueryMap;
export type MutationKey = keyof MutationMap;
/**
 * The keys `client.watch()` takes: what a host both answers as a query and sends as an event when
 * it changes.
 */
export type WatchKey = Extract<QueryKey, EventName>;

export interface SDKModule {
  namespace: string;
  // A module types its own operations; the client only passes them through.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  invokeOperation: (operationName: string, ...args: any[]) => any;
}
