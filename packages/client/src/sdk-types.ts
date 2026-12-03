// Import shared types (e.g. User and ApplicationMetadata)
import {
  ApplicationContext,
  UserInfo,
  PagesContextParams,
  ContentLayoutUpdatedData,
  ContentFieldsUpdatedData,
  PagesContext,
  UrlStateGetResponse,
  UrlStateSetPayload,
  UrlStateSetResponse
} from '@sitecore-marketplace-sdk/core';

// Re-export event data and Pages context types from core
export type {
  ContentLayoutUpdatedData,
  ContentFieldsUpdatedData,
  PagesContext,
  PagesContextSiteInfo
} from '@sitecore-marketplace-sdk/core';

// --- Host state types ---

// Define the allowed app types
export type AppType = 'portal' | 'xmc:xmapps' | 'xmc:pages-contextview';

// Define the host state type based on the app type.
// For 'portal' state is null; for other app types, it is an object.
export type HostState<T extends AppType = AppType> = T extends 'portal'
  ? null
  : T extends 'xmc:xmapps'
    ? XmcXmAppsHostState
    : T extends 'xmc:pages-contextview'
      ? XmcPagesContextViewHostState
      : never;

export interface XmcXmAppsHostState {
  environment: string;
  language: string;
  [key: string]: any;
}

export interface XmcPagesContextViewHostState {
  organizationId?: string;
  xmCloudTenantInfo?: XmcPagesContextViewTenantInfo;
  userInfo?: XmcPagesContextViewUserInfo;
  [key: string]: any;
}

export interface XmcPagesContextViewTenantInfo {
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
  [key: string]: any;
}

export interface XmcPagesContextViewUserInfo {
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
  [key: string]: any;
}

// Application metadata type
export interface ApplicationMetadata {
  resources: Array<{
    contextId: string;
    tenantName: string;
    tenantId: string;
  }>;
  appId: string;
  appType: AppType;
}

// Define the NavBarItem interface
interface NavBarItem {
  label: string;
  link?: string;
  icon?: Element;
  subMenu?: NavBarItem[];
}

// Define the NavbarItemsProps interface
export interface NavbarItemsProps {
  appLogo: string;
  appName: string;
  menu: NavBarItem[];
  helpLinks: NavBarItem[];
}

// --- Sites and Pages types ---

interface SiteContext {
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
        [key: string]: any;
      };
      [key: string]: any;
    }[];
    [key: string]: any;
  } | null;
  [key: string]: any;
}

// --- Static mappings for queries and mutations ---

export interface QueryMap {
  'host.user': {
    params: void;
    response: UserInfo;
    subscribe: false;
  };
  'host.state': {
    params: void;
    // In a real implementation the response depends on the configured app type.
    // For now, we use the generic HostState type.
    response: HostState;
    subscribe: true;
  };
  'pages.context': {
    params: void;
    response: PagesContext;
    subscribe: true;
  };
  'application.context': {
    params: void;
    response: ApplicationContext;
    subscribe: false;
  };
  'site.context': {
    params: void;
    response: SiteContext;
    subscribe: false;
  };
  'host.route': {
    params: void;
    response: string;
    subscribe: false; // subscribe feature isn't working properly, setting subscribable to false
  };
  /**
   * Current URL state of this app instance, or `null`. Always asks the host for its latest value.
   */
  'application.urlState': {
    params: void;
    response: UrlStateGetResponse;
    subscribe: false;
  };
}

export interface MutationMap {
  'pages.reloadCanvas': {
    params: void;
    response: void;
    subscribe: false;
  };
  'pages.context': {
    params: PagesContextParams;
    response: void;
    subscribe: false;
  };
  /**
   * Saves this app instance's state in the host URL. `state: null` clears it.
   * Resolves once the host has stored the value.
   */
  'application.urlState': {
    params: UrlStateSetPayload;
    response: UrlStateSetResponse;
    subscribe: false;
  };
}

export interface SubscribeMap {
  'pages.content.layoutUpdated': {
    data: ContentLayoutUpdatedData;
  };
  'pages.content.fieldsUpdated': {
    data: ContentFieldsUpdatedData;
  };
}

// Utility types for keys
export type QueryKey = keyof QueryMap;
export type MutationKey = keyof MutationMap;
export type SubscribeKey = keyof SubscribeMap;

export interface SDKModule {
  namespace: string;
  invokeOperation: (operationName: string, ...args: any[]) => any;
}
