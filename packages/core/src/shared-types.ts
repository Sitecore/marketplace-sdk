// Common types shared between Host and Client
export interface UserInfo {
  id: string;
  name: string;
  email: string;
}

export interface DeveloperInfo {
  id: string;
  name: string;
  profileUrl: string;
}

export interface GenericRequestData {
  /**
   * An optional context ID associated with the request.
   * This can be used to identify or group related requests.
   */
  contextId?: string;

  /**
   * The API endpoint path, which can be relative or absolute.
   * For example: '/api/resource' or 'https://example.com/api/resource'.
   */
  path: string;

  /**
   * The HTTP method to use for the request (e.g., 'GET', 'POST', 'PUT', 'DELETE').
   * Defaults to 'GET' if not specified.
   */
  method?: string;

  /**
   * Optional headers to include in the request.
   * These headers can be used to provide additional metadata or configuration
   * for the request, such as authentication tokens or content type.
   */
  headers?: Record<string, string>;

  /**
   * The request body as a Blob (preferred) or ArrayBuffer.
   * Blob is preferred for large payloads over postMessage because structured
   * clone can share underlying storage; ArrayBuffer is deep-copied unless transferred.
   * ArrayBuffer remains accepted for backward compatibility with older hosts.
   */
  body?: Blob | ArrayBuffer;

  /**
   * Indicates whether authentication is required for the request.
   * If true, the request will include authentication headers or tokens.
   */
  requiresAuth: boolean;

  /**
   * How the host should return the response body.
   * Omitted or `'arrayBuffer'` keeps the historical behavior so older clients
   * still receive an ArrayBuffer. `'blob'` opts in to a Blob response.
   */
  responseBodyType?: 'arrayBuffer' | 'blob';
}

export class GenericResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: Blob | ArrayBuffer;

  constructor(
    status: number,
    statusText: string,
    headers: Record<string, string>,
    body: Blob | ArrayBuffer,
  ) {
    this.status = status;
    this.statusText = statusText;
    this.headers = headers;
    this.body = body;
  }

  /**
   * Parses the body of the response as JSON.
   * @returns {Promise<any>} The parsed JSON object.
   */
  async json(): Promise<any> {
    return JSON.parse(await this.text());
  }

  /**
   * Parses the body of the response as a string.
   * @returns {Promise<string>} The parsed text.
   */
  async text(): Promise<string> {
    if (this.body instanceof Blob) {
      return this.body.text();
    }
    return new TextDecoder().decode(this.body);
  }

  /**
   * Returns the body as an ArrayBuffer.
   * @returns {Promise<ArrayBuffer>} The raw binary data.
   */
  async arrayBuffer(): Promise<ArrayBuffer> {
    if (this.body instanceof Blob) {
      return this.body.arrayBuffer();
    }
    return this.body;
  }

  /**
   * Returns the body as a Blob.
   * @returns {Promise<Blob>} The Blob representation of the response body.
   */
  async blob(): Promise<Blob> {
    if (this.body instanceof Blob) {
      return this.body;
    }
    return new Blob([this.body], {
      type: this.headers['content-type'] || 'application/octet-stream',
    });
  }
}

/**
 * Represents a resource in an application runtime context.
 */
export interface ApplicationResourceContext {
  resourceId: string;
  tenantId: string;
  tenantName?: string;
  tenantDisplayName?: string;
  context: {
    live: string;
    preview: string;
  };
  [key: string]: any;
}

/**
 * Represents a touchpoint metadata in an application runtime context.
 * @deprecated Use ApplicationExtensionPointMetaContext instead
 */
export interface ApplicationTouchpointMetaContext {
  route: string;
  id: string;
  title?: string;
  description?: string;
  iconUrl?: string;
  pictureUrl?: string;
  developerName?: string;
  display?: string;
  [key: string]: any;
}

/**
 * Represents an extension point metadata in an application runtime context.
 */
export interface ApplicationExtensionPointMetaContext {
  route: string;
  id: string;
  title?: string;
  description?: string;
  iconUrl?: string;
  pictureUrl?: string;
  developerName?: string;
  display?: string;
  [key: string]: any;
}

/**
 * Represents a touchpoint in an application runtime context.
 * @deprecated Use ApplicationExtensionPointContext instead
 */
export interface ApplicationTouchpointContext {
  touchpointId: string;
  route?: string;
  meta?: ApplicationTouchpointMetaContext[];
  [key: string]: any;
}

/**
 * Represents an extension point in an application runtime context.
 */
export interface ApplicationExtensionPointContext {
  extensionPointId: string;
  route?: string;
  meta?: ApplicationExtensionPointMetaContext[];
  [key: string]: any;
}

export interface ApplicationContext {
  id: string;
  url: string;
  name?: string;
  type?: string;
  iconUrl?: string;
  state?: string;
  installationId?: string;
  MarketplaceAppTenantId?: string;
  organizationId?: string;
  permissions?: Permissions;
  /** @deprecated Use resourceAccess instead */
  resources?: ApplicationResourceContext[];
  /** @deprecated Use extensionPoints instead */
  touchpoints?: ApplicationTouchpointContext[];
  resourceAccess?: ApplicationResourceContext[];
  extensionPoints?: ApplicationExtensionPointContext[];
  [key: string]: any;
}

/**
 * Represents a collection of permission settings for different contexts.
 */
export interface Permissions {
  iframe?: IFramePermission;
  [key: string]: any;
}

/**
 * Represents iframe permission settings for sandbox and allow attributes.
 */
export interface IFramePermission {
  /** Array of sandbox permissions (e.g., "allow-popups", "allow-popups-to-escape-sandbox") */
  sandbox?: string[];
  /** Array of allow permissions (e.g., "clipboard-write", "clipboard-read") */
  allow?: string[];
  [key: string]: any;
}

/**
 * Represents the runtime context of an application.
 */
export interface ApplicationRuntimeContext {
  installationId: string;
  MarketplaceAppTenantId?: string;
  organizationId?: string;
  application: {
    id: string;
    name: string;
    type: string;
    url: string;
    iconUrl?: string;
    state: string;
    [key: string]: any;
  };
  permissions?: Permissions;
  /** @deprecated Use resourceAccess instead */
  resources?: ApplicationResourceContext[];
  /** @deprecated Use extensionPoints instead */
  touchpoints?: ApplicationTouchpointContext[];
  resourceAccess?: ApplicationResourceContext[];
  extensionPoints?: ApplicationExtensionPointContext[];
  developer?: DeveloperInfo;
  [key: string]: any;
}

/**
 * External URL navigation payload.
 */
export interface ExternalUrlPayload {
  /** The URL to navigate to */
  url: string;
  /** Whether to open the URL in a new tab */
  newTab?: boolean;
}

/**
 * Parameters for Pages Context mutation.
 */
export interface PagesContextParams {
  itemId?: string;
  language?: string;
  itemVersion?: number;
}

/**
 * Parameters for Pages Content subscription events.
 */
export interface BaseContentUpdatedData {
  itemId: string;
  language: string;
  itemVersion: number;
}

export interface Field {
  fieldId: string;
  value: string;
  originalValue?: string;
}

export interface Layout {
  type: 'FINAL' | 'SHARED';
}

export interface ContentLayoutUpdatedData extends BaseContentUpdatedData {
  layout: Layout;
}

export interface ContentFieldsUpdatedData extends BaseContentUpdatedData {
  fields: Field[];
}

// --- Pages context, sent by Pages in the `pages.context` query and event ---

export interface PagesContext {
  siteInfo?: PagesContextSiteInfo;
  pageInfo?: PagesContextPageInfo;
  [key: string]: any;
}

export interface PagesContextSiteInfo {
  id?: string;
  hostId?: string;
  name?: string;
  displayName?: string;
  language?: string;
  appName?: string;
  layoutServiceConfig?: string;
  renderingEngineEndpointUrl?: string;
  renderingEngineApplicationUrl?: string;
  pointOfSale?: {
    language?: string;
    name?: string;
    [key: string]: any;
  }[];
  startItemId?: string;
  supportedLanguages?: string[];
  collectionId?: string;
  properties?: {
    isSxaSite?: boolean;
    tagsFolderId?: string;
    isLocalDatasourcesEnabled?: boolean;
    [key: string]: any;
  };
  description?: string;
  thumbnail?: {
    url?: string;
    rootPath?: string;
    autogenerated?: boolean;
    [key: string]: any;
  };
  created?: string;
  createdBy?: string;
  sortOrder?: number;
  brandKitId?: string;
  permissions?: {
    canAdmin?: boolean;
    canWrite?: boolean;
    canCreate?: boolean;
    canDelete?: boolean;
    canRename?: boolean;
    canRead?: boolean;
    canPublish?: boolean;
    canDuplicate?: boolean;
    [key: string]: any;
  };
  languages?: string[];
  hosts?: any;
  errorPagesConfiguration?: any;
  settings?: {
    thumbnailsRootPath?: string;
    generateThumbnails?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface PageInfoPageVersion {
  name?: string;
  id?: string;
  version?: number;
  versionName?: string;
  revision?: string;
  versions?: any;
  displayName?: string;
  icon?: string;
  path?: string;
  url?: string;
  hasChildren?: boolean;
  ancestors?: any;
  language?: string;
  parent?: {
    id?: string;
    [key: string]: any;
  };
  workflow?: any | null;
  template?: {
    name?: string;
    id?: string;
    displayName?: string;
    baseTemplateIds?: string[] | null;
    path?: string;
    [key: string]: any;
  };
  fields?: any;
  isFolder?: boolean;
  isLatestPublishableVersion?: boolean;
  creationDate?: string;
  updatedDate?: string;
  createdBy?: string;
  updatedBy?: string;
  permissions?: {
    canWrite?: boolean;
    canDelete?: boolean;
    canRename?: boolean;
    canCreate?: boolean;
    canPublish?: boolean;
    canWriteLanguage?: boolean;
    [key: string]: any;
  };
  locking?: {
    lockedByCurrentUser?: boolean;
    isLocked?: boolean;
    [key: string]: any;
  };
  publishing?: {
    hasPublishableVersion?: boolean;
    isPublishable?: boolean;
    validFromDate?: string;
    validToDate?: string;
    isAvailableToPublish?: boolean;
    [key: string]: any;
  };
  presentationDetails?: string;
  layoutEditingKind?: any;
  route?: string;
  [key: string]: any;
}

export interface PagesContextPageInfo extends PageInfoPageVersion {
  versions?: PageInfoPageVersion[];
  hasVersions?: boolean;
  children?: any;
  insertOptions?: any;
}

/**
 * Payload of the `host.route` event, sent by the Portal shell when the user picks one of the
 * app's top-bar menu items.
 */
export interface HostRouteEventData {
  /** The route the app should show, such as `/settings` */
  route: string;
}

/**
 * The events a host sends to an app, keyed by wire name, with each one's payload. Host and
 * client SDKs type `emit()` and `on()` with it. Wire names never change.
 */
export interface EventMap {
  /** The open site and page in Pages changed */
  'pages.context': PagesContext;
  /** Fields of an item were saved in Pages */
  'pages.content.fieldsUpdated': ContentFieldsUpdatedData;
  /** The layout of an item was saved in Pages */
  'pages.content.layoutUpdated': ContentLayoutUpdatedData;
  /** The user picked one of the app's top-bar menu items in the Portal shell */
  'host.route': HostRouteEventData;
}

/** Wire name of an event in {@link EventMap}. */
export type EventName = keyof EventMap;
