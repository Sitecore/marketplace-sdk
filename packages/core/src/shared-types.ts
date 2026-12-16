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
   * The request body, which must be provided as an ArrayBuffer.
   * This is typically used for sending binary data or serialized content.
   */
  body?: ArrayBuffer;

  /**
   * Indicates whether authentication is required for the request.
   * If true, the request will include authentication headers or tokens.
   */
  requiresAuth: boolean;
}

export class GenericResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: ArrayBuffer;

  constructor(
    status: number,
    statusText: string,
    headers: Record<string, string>,
    body: ArrayBuffer,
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
  text(): Promise<string> {
    return Promise.resolve(new TextDecoder().decode(this.body));
  }

  /**
   * Returns the body as an ArrayBuffer.
   * @returns {Promise<ArrayBuffer>} The raw binary data.
   */
  arrayBuffer(): Promise<ArrayBuffer> {
    return Promise.resolve(this.body);
  }

  /**
   * Returns the body as a Blob.
   * @returns {Promise<Blob>} The Blob representation of the response body.
   */
  blob(): Promise<Blob> {
    return Promise.resolve(
      new Blob([this.body], {
        type: this.headers['content-type'] || 'application/octet-stream',
      }),
    );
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
}

/**
 * Represents an extension point in an application runtime context.
 */
export interface ApplicationExtensionPointContext {
  extensionPointId: string;
  /** `null` when the extension point has no route of its own */
  route?: string | null;
  meta?: ApplicationExtensionPointMetaContext[];
}

/**
 * What an app gets from `client.query('application.context')`: the host sends the
 * {@link ApplicationRuntimeContext} it was given, with the fields of `application` at the top
 * level.
 *
 * A field typed `| null` is sent as `null` when it is empty, so check it with `!= null` or `?.`,
 * not `!== undefined`. `url` is never empty: a host doesn't start an app without it.
 */
export interface ApplicationContext {
  id: string;
  url: string;
  name?: string;
  type?: string;
  iconUrl?: string | null;
  state?: string | null;
  installationId?: string;
  marketplaceAppTenantId?: string | null;
  organizationId?: string;
  permissions?: AppPermissions;
  resourceAccess?: ApplicationResourceContext[];
  extensionPoints?: ApplicationExtensionPointContext[];
  developer?: DeveloperInfo | null;
}

/**
 * Represents a collection of permission settings for different contexts.
 */
export interface AppPermissions {
  iframe?: IFramePermission;
}

/**
 * Represents iframe permission settings for sandbox and allow attributes.
 */
export interface IFramePermission {
  /** Array of sandbox permissions (e.g., "allow-popups", "allow-popups-to-escape-sandbox") */
  sandbox?: string[];
  /** Array of allow permissions (e.g., "clipboard-write", "clipboard-read") */
  allow?: string[];
}

/**
 * Represents the runtime context of an application. A field typed `| null` is sent as `null`
 * when it is empty.
 */
export interface ApplicationRuntimeContext {
  installationId: string;
  marketplaceAppTenantId?: string | null;
  organizationId?: string;
  application: {
    id: string;
    name: string;
    type: string;
    url: string;
    iconUrl?: string | null;
    state: string | null;
  };
  permissions?: AppPermissions;
  resourceAccess?: ApplicationResourceContext[];
  extensionPoints?: ApplicationExtensionPointContext[];
  developer?: DeveloperInfo | null;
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

/**
 * A component (rendering) on the page in the Pages canvas.
 */
export interface CanvasSelectedComponent {
  /** Rendering instance id: the `uid` of the rendering in presentation details. */
  componentReferenceId: string;
  /** Id of the rendering definition item. */
  componentId: string;
  /** Resolved datasource item id, or `null` if the component has no datasource. Never a path or a `local:` reference. */
  datasourceId: string | null;
  /** Key of the placeholder the component is in, as stored in presentation details. */
  placeholderKey: string;
}

/**
 * A component is selected in the Pages canvas.
 */
export interface CanvasComponentSelection {
  type: 'component';
  /** The selected component. */
  component: CanvasSelectedComponent;
}

/**
 * A field is selected in the Pages canvas.
 */
export interface CanvasFieldSelection {
  type: 'field';
  /** Component the field is rendered in, or `null` when the field is on the page item itself. */
  component: CanvasSelectedComponent | null;
  /** The selected field. `itemId` is the item that owns the field value (datasource or page item). */
  field: {
    fieldId: string;
    itemId: string;
    itemVersion: number;
  };
}

/**
 * A placeholder is selected in the Pages canvas.
 */
export interface CanvasPlaceholderSelection {
  type: 'placeholder';
  /** Component that contains the placeholder, or `null` for a top-level placeholder. */
  component: CanvasSelectedComponent | null;
  /** The selected placeholder. */
  placeholder: {
    placeholderKey: string;
  };
}

/**
 * The element selected in the Pages canvas, discriminated by `type`.
 *
 * New `type` values may be added in future versions. Apps must ignore selection types
 * they don't recognize and should avoid exhaustive (`never`) checks on `type`.
 */
export type CanvasSelection =
  | CanvasComponentSelection
  | CanvasFieldSelection
  | CanvasPlaceholderSelection;

/**
 * Payload of the `pages.canvas.selectionChanged` event.
 */
export interface CanvasSelectionData {
  /** Id of the page item open in the canvas. */
  itemId: string;
  /** Language of the page open in the canvas. */
  language: string;
  /** Version of the page open in the canvas. */
  itemVersion: number;
  /** The current selection, or `null` when nothing is selected. */
  selection: CanvasSelection | null;
}

// --- Pages context, sent by Pages in the `pages.context` query and event ---

/**
 * The site and the page that are open in Pages. The fields are the ones Pages sends; a field that
 * is not declared here is a compile error, not `any`. Parts whose shape is not described are
 * `unknown`: check them before use.
 */
export interface PagesContext {
  siteInfo?: PagesContextSiteInfo;
  pageInfo?: PagesContextPageInfo;
}

export interface PagesContextSiteInfo {
  id?: string;
  hostId?: string;
  name?: string;
  displayName?: string;
  language?: string;
  appName?: string;
  /** The URL scheme of the site, such as `https` */
  scheme?: string;
  targetHostname?: string;
  hostnames?: string[];
  renderingHostName?: string;
  mediaRoot?: string;
  layoutServiceConfig?: string;
  renderingEngineEndpointUrl?: string;
  renderingEngineApplicationUrl?: string;
  pointOfSale?: {
    language?: string;
    name?: string;
  }[];
  startItemId?: string;
  supportedLanguages?: string[];
  collectionId?: string;
  properties?: {
    isSxaSite?: boolean;
    tagsFolderId?: string;
    isLocalDatasourcesEnabled?: boolean;
  };
  description?: string;
  thumbnail?: {
    url?: string;
    rootPath?: string;
    autogenerated?: boolean;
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
  };
  languages?: string[];
  hosts?: unknown;
  errorPagesConfiguration?: unknown;
  settings?: {
    thumbnailsRootPath?: string;
    generateThumbnails?: string;
  };
}

export interface PageInfoPageVersion {
  name?: string;
  id?: string;
  version?: number;
  versionName?: string;
  revision?: string;
  versions?: unknown;
  displayName?: string;
  icon?: string;
  path?: string;
  url?: string;
  hasChildren?: boolean;
  ancestors?: unknown;
  language?: string;
  parent?: {
    id?: string;
  };
  workflow?: unknown;
  template?: {
    name?: string;
    id?: string;
    displayName?: string;
    baseTemplateIds?: string[] | null;
    path?: string;
  };
  fields?: unknown;
  isFolder?: boolean;
  hasPresentation?: boolean;
  templateId?: string | null;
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
  };
  locking?: {
    lockedByCurrentUser?: boolean;
    isLocked?: boolean;
  };
  publishing?: {
    hasPublishableVersion?: boolean;
    isPublishable?: boolean;
    validFromDate?: string;
    validToDate?: string;
    isAvailableToPublish?: boolean;
  };
  presentationDetails?: string;
  layoutEditingKind?: unknown;
  route?: string;
}

export interface PagesContextPageInfo extends PageInfoPageVersion {
  versions?: PageInfoPageVersion[];
  hasVersions?: boolean;
  children?: unknown;
  insertOptions?: unknown;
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
  /**
   * The selection in the Pages canvas changed: a component, a field or a placeholder, or
   * `selection: null` when nothing is selected. Only sent by Pages versions that support it.
   */
  'pages.canvas.selectionChanged': CanvasSelectionData;
  /** The user picked one of the app's top-bar menu items in the Portal shell */
  'host.route': HostRouteEventData;
}

/** Wire name of an event in {@link EventMap}. */
export type EventName = keyof EventMap;
