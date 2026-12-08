/**
 * Client SDK provides high-level abstractions for interacting with the host application
 * via the Core SDK. It exposes a query/mutation API similar to React Query.
 *
 * - Queries support one-off data requests and (optionally) subscriptions for live updates.
 * - Mutations trigger host-side state changes or HTTP requests.
 *
 * Usage example:
 *   const client = await ClientSDK.init({
 *     origin: 'https://host.app',
 *     target: window.parent,
 *     timeout: 5000
 *   });
 * const { data } = await client.query('host.user');
 */

import {
  CoreError,
  CoreSDK,
  ExternalUrlPayload,
  GenericRequestData,
  GenericResponseData,
  JsonObject,
  Logger,
  PROTOCOL_VERSION,
  URL_STATE_ACTION,
  UrlStateSetPayload,
  createLogger,
  encodeUrlState,
} from '@sitecore-marketplace-sdk/core';
import {
  ClientSDKConfig,
  ClientSDKInitConfig,
  HostInfo,
  MutationOptions,
  QueryOptions,
  QueryResult,
  SubscribeOptions,
} from './types'; // This might be adjusted if you merge config changes
import { StateManager } from './state';
import { CLIENT_SDK } from './version';
import { fromProtocol1Host, isUrlStateAnswer, notSupportedByHost } from './compat/protocol-1';
import type {
  QueryKey,
  QueryMap,
  MutationKey,
  MutationMap,
  NavbarItemsProps,
  SDKModule,
  SubscribeKey,
  SubscribeMap,
} from './sdk-types';

/** A value as logged: URL state is never logged. */
const loggable = (key: string, value: unknown) =>
  key === URL_STATE_ACTION && value !== undefined ? '[redacted]' : value;

export class ClientSDK {
  private stateManager: StateManager;
  private coreSdk: CoreSDK;
  private modules: Map<string, SDKModule> = new Map();
  /** Core's logger with this instance's `debug` and `logger` options. Core logs through the same options. */
  private logger: Logger;

  constructor(private config: ClientSDKConfig) {
    this.logger = createLogger(config);
    this.stateManager = new StateManager();
    // Instantiate CoreSDK internally with the provided configuration.
    this.coreSdk = new CoreSDK(this.config);
  }

  /**
   * Creates and initializes a ClientSDK instance.
   *
   * This static method encapsulates the logic that was formerly in create-client.ts.
   * It builds the necessary configuration, instantiates the ClientSDK, performs the handshake,
   * and returns an instance that is ready to execute requests.
   *
   * @param config - The configuration for the client SDK.
   *                 Includes the host origin, the target window (typically window.parent),
   *                 and an optional timeout.
   * @returns A Promise that resolves with an initialized and ready-to-use ClientSDK instance.
   *
   * @example
   * ```typescript
   * const client = await ClientSDK.init({
   *   origin: 'https://host.app',
   *   target: window.parent,
   *   timeout: 5000
   * });
   * ```
   */
  static async init(config: ClientSDKInitConfig): Promise<ClientSDK> {
    // Build core configuration based on the provided parameters.
    const coreConfig: ClientSDKConfig = {
      target: config.target || window.parent, // Default to window.parent if not provided
      targetOrigin: config.origin, // Host's origin
      selfOrigin: window.location.origin, // Automatically derived client SDK origin
      timeout: config.timeout,
      debug: config.debug,
      logger: config.logger,
      events: config.events,
      navbarItems: config.navbarItems,
    };
    const client = new ClientSDK(coreConfig);
    // Run the handshake. If this throws, the promise is rejected.
    await client.initialize();

    await client.setNavbarItems(config.navbarItems);

    // Register modules if provided
    if (config.modules) {
      for (const module of config.modules) {
        client.registerModule(module);
      }
    }

    if (window) {
      client.logger.debug('window is available. Assigning client to window');
      (window as any).sitecore_marketplace__clientSdk = client;
    } else {
      client.logger.debug('window is not available. Not assigning client to window');
    }
    // Register handlers using the provided client events.
    if (config.events) {
      client.registerHandlers();
    }
    return client;
  }

  /**
   * Initializes the client SDK by performing a handshake with the host application.
   * Must be called after the client script loads (when running inside an iframe).
   * @returns A Promise that resolves once the handshake is successfully completed.
   */
  async initialize(): Promise<void> {
    try {
      // Step 1: Initialize the core SDK with basic configuration
      this.coreSdk.initialize({
        type: 'client',
        targetOrigin: this.config.targetOrigin,
        selfOrigin: this.config.selfOrigin || window.location.origin,
        version: '1',
        protocol: PROTOCOL_VERSION,
        sdk: CLIENT_SDK,
      });

      this.logger.info('Client SDK initialized, performing handshake...');

      // Step 2: Connect by performing the handshake
      await this.coreSdk.connect();

      this.logger.info('Client handshake successful.');
    } catch (error) {
      this.logger.error('Client handshake failed:', error);
      // Nothing can use this instance: stop listening, so a late answer finds nobody.
      this.coreSdk.destroy();
      throw error;
    }
  }

  /**
   * What the host reported in the handshake. A host on host-sdk 2.7 or earlier reports nothing:
   * `{ protocol: 1, version: undefined, capabilities: [] }`.
   */
  get host(): HostInfo {
    const peer = this.coreSdk.getPeer();
    return {
      protocol: peer?.protocol ?? 1,
      version: peer?.sdk?.version,
      capabilities: [...(peer?.capabilities ?? [])],
    };
  }

  /**
   * Whether the host lists an action in its capabilities, by the action's wire name: the key for
   * a query (`'application.urlState'`, `'pages.context'`), `'<key>:mutation'` for the mutation of
   * a key that also has a query (`'pages.context:mutation'`), and the action a direct method
   * sends (`'pages.getValue'` for `getValue()`).
   *
   * A host on protocol 1 lists nothing, so this is `false` there even for actions that work:
   * call the action and handle `NOT_SUPPORTED` instead.
   *
   * @example
   * ```typescript
   * if (client.supports('application.urlState')) {
   *   await client.mutate('application.urlState', { params: { state } });
   * }
   * ```
   */
  supports(action: string): boolean {
    return this.host.capabilities.includes(action);
  }

  /**
   * Whether the host has said what it supports: it is on protocol 2 or later and sent a list. A
   * host that sent no list, or an empty one, has said nothing, so it is asked like a host on
   * protocol 1: a missing list must not turn every call into `NOT_SUPPORTED`.
   */
  private get hostListsCapabilities(): boolean {
    const { protocol, capabilities } = this.host;
    return protocol >= 2 && capabilities.length > 0;
  }

  /**
   * Sends a request to the host. A host that has said what it supports is not asked for an
   * action it doesn't list: the call fails here with `NOT_SUPPORTED`, without a round trip. The
   * lookup is the host's own: the action as sent, then the action without its `:query` or
   * `:mutation` suffix. A host on protocol 1 is asked, and its answer is read by
   * `compat/protocol-1.ts`.
   */
  private async request<T, R>(action: string, payload?: T, options?: { timeoutMs?: number }): Promise<R> {
    const { protocol, capabilities } = this.host;
    const key = action.split(':')[0];
    if (this.hostListsCapabilities && !capabilities.includes(action) && !capabilities.includes(key)) {
      throw CoreError.notSupported(
        key,
        `This host does not list "${action}" in its capabilities. Check client.supports() before calling it, or handle this error.`,
      );
    }
    try {
      return await this.coreSdk.request<T, R>(action, payload, ...(options === undefined ? [] : [options]));
    } catch (error) {
      throw protocol < 2 ? fromProtocol1Host(action, error) : error;
    }
  }

  private registerModule(module: SDKModule): void {
    this.modules.set(module.namespace, module);
  }

  private hasModule(namespace: string): boolean {
    return this.modules.has(namespace);
  }

  private availableModules(): string[] {
    return Array.from(this.modules.keys());
  }

  private resolveOperation(keyOrOperationKey: string, type: 'query' | 'mutation'): { request: Function; operation: string } {
    let request = this.request.bind(this); // Bind to preserve context
    let operation = keyOrOperationKey + ':' + type; // Default operation name

    if (keyOrOperationKey.includes('.')) {
      const firstDotIndex = keyOrOperationKey.indexOf('.');
      const namespace = keyOrOperationKey.substring(0, firstDotIndex); // Everything before the first `.`
      const operationName = keyOrOperationKey.substring(firstDotIndex + 1); // Everything after the first `.`

      const module = this.modules.get(namespace);

      if (module) {
        request = (operation: string, params: any, options?: { timeoutMs?: number }) =>
          module.invokeOperation(operation, {
            ...params,
            fetch: params?.fetch ?? ((input: globalThis.Request) => this._fetch(input, options)),
          });
        operation = operationName;
      }
    }

    if (keyOrOperationKey === URL_STATE_ACTION) {
      request = this.urlStateRequest(request);
    }

    return { request, operation };
  }

  /**
   * Checks the state before it's sent, so the app gets the same errors as from the host instead of
   * a `DataCloneError`. A host on protocol 1 that doesn't know URL state can answer with no data
   * instead of an error; that becomes `NOT_SUPPORTED` too.
   */
  private urlStateRequest<F extends (...args: any[]) => Promise<any>>(request: F): F {
    return (async (operation: string, params?: UrlStateSetPayload) => {
      if (operation.endsWith(':mutation')) {
        if (params?.state !== null) await encodeUrlState(params?.state as JsonObject);
        // Only the state is sent, as plain JSON: a Proxy such as a Vue `reactive` or a MobX
        // object passes the check, but `postMessage` can't clone it.
        const { state } = params!;
        params = { state: state === null ? null : JSON.parse(JSON.stringify(state)) };
      }
      const data: unknown = await request(operation, params);
      if (this.host.protocol < 2 && !isUrlStateAnswer(data)) throw notSupportedByHost(operation);
      return data;
    }) as F;
  }

  private registerHandlers(): void {
    if (!this.coreSdk) return;
    const events = this.config.events || {};

    // Handle "pages.context" requests using the new on subscription.
    this.coreSdk.on('pages.context', async (payload: any) => {
      this.logger.debug('Received pages.context request:', payload);
      if (!events.onPageContextUpdate) {
        this.logger.debug('onPageContextUpdate event listener is not set.');
        return;
      }
      events.onPageContextUpdate(payload);
      this.logger.debug('Processed pages.context request.');
    });

    this.coreSdk.on('host.route', (payload: any) => {
      if (this.config.events?.onRouteUpdate) {
        this.config.events.onRouteUpdate(payload.route);
      }
    });
  }

  /**
   * Executes a query against the host application. Queries can be one-off requests
   * or subscriptions that receive live updates.
   *
   * @param key - The query key identifying the resource (e.g. 'host.state', 'host.user')
   * @param options - Configuration for the query
   * @param options.params - Request parameters (headers, query, body)
   * @param options.subscribe - Whether to subscribe to live updates
   * @param options.timeoutMs - Custom timeout in milliseconds
   * @param options.onSuccess - Callback when query succeeds
   * @param options.onError - Callback when query fails
   *
   * @example
   * ```typescript
   * // One-off query
   * const { data } = await client.query('host.user');
   *
   * // Query with subscription
   * const { data, unsubscribe } = await client.query('host.state', {
   *   subscribe: true,
   *   onSuccess: (newState) => console.log('State updated:', newState)
   * });
   *
   * // Later: cleanup subscription
   * unsubscribe?.();
   * ```
   */

  async query<K extends QueryKey>(key: K, queryOptions?: QueryOptions<K>): Promise<QueryResult<K>> {
    const { request, operation } = this.resolveOperation(key as string, 'query');

    const { subscribe, onSuccess, onError, params, timeoutMs } = queryOptions || {};
    const hashedKey = subscribe ? key : await this.generateKeyWithHash(key, queryOptions);
    this.logger.debug(
      `Query (${key}) initiated with params:`,
      loggable(key, params),
      `timeoutMs: ${timeoutMs}`,
    );

    let unsubscribe: (() => void) | undefined;
    try {
      if (subscribe) {
        unsubscribe = this.handleSubscription(hashedKey, onSuccess, onError);
      }

      this.stateManager.updateQueryState(hashedKey, { status: 'loading' });

      const data = (await request(
        operation, params, ...(timeoutMs === undefined ? [] : [{ timeoutMs }]),
      )) as QueryMap[K]['response'];
      this.logger.debug(`Query (${key}) success:`, loggable(key, data));

      this.stateManager.updateQueryState(hashedKey, {
        status: 'success',
        data,
      });

      const state = this.stateManager.getQueryState(hashedKey);

      return {
        data: state.data as QueryMap[K]['response'] | undefined,
        error: undefined,
        status: state.status,
        isLoading: state.status === 'loading',
        isError: false,
        isSuccess: true,
        refetch: () => this.query(key, queryOptions),
        unsubscribe: subscribe ? unsubscribe : undefined,
      };
    } catch (error) {
      this.logger.error(`Query (${key}) error:`, error);
      this.stateManager.updateQueryState(hashedKey, {
        status: 'error',
        error: error as Error,
      });

      onError?.(error as Error);

      return {
        data: undefined,
        error: error as Error,
        status: 'error',
        isLoading: false,
        isError: true,
        isSuccess: false,
        refetch: () => this.query(key, queryOptions),
        unsubscribe: subscribe ? unsubscribe : undefined,
      };
    }
  }

  private handleSubscription<K extends QueryKey>(
    hashedKey: string,
    onSuccess?: (data: QueryMap[K]['response']) => void,
    onError?: (error: Error) => void,
  ): () => void {
    const stateChangeUnsubscribe = this.stateManager.subscribe(hashedKey, (state) => {
      if (state.data) {
        onSuccess?.(state.data as QueryMap[K]['response']);
      }
      if (state.error) {
        onError?.(state.error);
      }
    });

    this.stateManager.incrementSubscriptionCount(hashedKey);
    if (this.stateManager.getSubscriptionCount(hashedKey) === 1) {
      const coreUnsubscribe = this.coreSdk.on(hashedKey, (updatedData) => {
        this.stateManager.updateQueryState(hashedKey, {
          status: 'success',
          data: updatedData,
        });
      });
      this.stateManager.updateQueryState(hashedKey, { unsubscribe: coreUnsubscribe });
    }

    return () => {
      stateChangeUnsubscribe?.();
      this._unsubscribe(hashedKey);
    };
  }

  private async generateKeyWithHash<K extends QueryKey>(
    key: K,
    options?: QueryOptions<K>,
  ): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(options || {}));
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
    return `${key}_${hashHex}`;
  }

  /**
   * Executes a mutation against the host application. Mutations trigger host-side state changes or HTTP requests.
   *
   * @param key - The mutation key identifying the resource (e.g. 'host.update', 'host.delete')
   * @param options - Configuration for the mutation
   * @param options.params - Request parameters (headers, query, body)
   * @param options.timeoutMs - Custom timeout in milliseconds
   * @param options.onSuccess - Callback when mutation succeeds
   * @param options.onError - Callback when mutation fails
   *
   * @example
   * ```typescript
   * // Mutation with key
   * const response = await client.mutate('host.update', {
   *   params: { id: 1, name: 'New Name' },
   *   onSuccess: (data) => console.log('Update successful:', data),
   *   onError: (error) => console.error('Update failed:', error),
   * });
   * ```
   */
  async mutate<K extends MutationKey>(
    key: K,
    mutationOptions?: MutationOptions<K>,
  ): Promise<MutationMap[K]['response']> {
    const { request, operation } = this.resolveOperation(key as string, 'mutation');
    const { onSuccess, onError, params, timeoutMs } = mutationOptions || {};
    this.logger.debug(
      `Mutation (${key}) initiated with params:`,
      loggable(key, params),
      `timeoutMs: ${timeoutMs}`,
    );

    try {
      const data = (await request(
        operation, params, ...(timeoutMs === undefined ? [] : [{ timeoutMs }]),
      )) as MutationMap[K]['response'];
      this.logger.debug(`Mutation (${key}) success:`, loggable(key, data));
      onSuccess?.(data);
      return data;
    } catch (error) {
      this.logger.error(`Mutation (${key}) error:`, error);
      onError?.(error as Error);
      throw error;
    }
  }

  /**
   * Subscribes to events from the host application. This is a dedicated API for event-based subscriptions,
   * separate from the query API. Use this when you want to listen to specific events like content updates.
   *
   * @param eventKey - The event key identifying the event to subscribe to, using format '<resource>.<eventAction>'
   * @param options - Configuration for the subscription
   * @param options.onData - Callback when event data is received
   * @param options.onError - Optional callback when subscription encounters an error
   *
   * @returns A function to unsubscribe from the event
   *
   * @example
   * ```typescript
   * // Subscribe to specific event using format <resource>.<eventAction>
   * const unsubscribe = client.subscribe('pages.content.layoutUpdated', {
   *   onData: (data) => {
   *     console.log('Layout updated:', data);
   *   },
   *   onError: (error) => {
   *     console.error('Subscription error:', error);
   *   }
   * });
   *
   * // Later: cleanup subscription
   * unsubscribe();
   * ```
   */
  subscribe<K extends SubscribeKey>(eventKey: K, options: SubscribeOptions<K>): () => void {
    const { onData, onError } = options;
    this.logger.debug(`Subscribing to event: ${eventKey}`);

    try {
      // Subscribe to the event using core SDK
      const unsubscribe = this.coreSdk.on<SubscribeMap[K]['data']>(
          eventKey, (data: SubscribeMap[K]['data']) => {
            try {
              this.logger.debug(`Received event data for ${eventKey}:`, data);
              onData(data);
            } catch (error) {
              this.logger.error(`Error in onData callback for ${eventKey}:`, error);
              onError?.(error as Error);
            }
          });

      this.logger.info(`Successfully subscribed to event: ${eventKey}`);

      // Return unsubscribe function
      return () => {
        this.logger.debug(`Unsubscribing from event: ${eventKey}`);
        unsubscribe();
      };
    } catch (error) {
      this.logger.error(`Failed to subscribe to event ${eventKey}:`, error);
      onError?.(error as Error);
      // Return a no-op unsubscribe function if subscription fails
      return () => {};
    }
  }

  private async _fetch(input: globalThis.Request, options?: { timeoutMs?: number }): Promise<Response> {
    const url = new URL(input.url);
    const path = url.pathname + url.search + url.hash;

    const method = input.method || 'GET';
    const headers = input?.headers ? Object.fromEntries(new Headers(input.headers)) : undefined;
    const body = await input.arrayBuffer();

    const genericRequest: GenericRequestData = {
      body: body.byteLength > 0 ? body : undefined,
      headers,
      method,
      path,
      requiresAuth: true,
    };

    return this.request<GenericRequestData, GenericResponseData>('host.request', genericRequest, options)
      .then((response) => {
        const init: ResponseInit = {
          headers: response.headers || {},
          status: response.status || 200,
          statusText: response.statusText || '',
        };
        return new Response(response.body, init);
      });
  }

  async logout(): Promise<void> {
    await this.request('host.logout');
  }

  async openProfile(): Promise<void> {
    await this.request('host.openProfile');
  }

  async navigateToExternalUrl(url: string, newTab: boolean = true): Promise<void> {
    if (!url) {
      throw new Error('URL is required for navigateToExternalUrl');
    }

    const payload: ExternalUrlPayload = { url, newTab };
    await this.request('host.navigateTo.externalUrl', payload);
  }

  /**
   * Sends a route event to consumers without triggering navigation.
   * This method broadcasts route information that can be received by listeners
   * registered to the 'host.route' event.
   *
   * @param route - The route path or identifier to broadcast
   * @returns A Promise that resolves when the event has been sent
   *
   * @example
   * ```typescript
   * // Send a route event with additional context data
   * await client.emitRouteEvent('/products/123');
   */
  async emitRouteEvent(route: string): Promise<void> {
    if (!route) {
      throw new Error('Route is required for sendRouteEvent');
    }
    this.logger.debug(`Sending route event: ${route}`);

    const payload = { route };
    this.coreSdk.emit('client.route', payload);
  }

  /**
   * Requests the current value from the host application.
   * @returns A Promise resolving to the value returned by the host.
   */
  async getValue(): Promise<any> {
    return this.request('pages.getValue', {});
  }

  /**
   * Requests the current page HTML from the host application.
   * @returns A Promise resolving to the page HTML returned by the host.
   */
  async getPageHTML(): Promise<string> {
    return this.request('pages.getPageHTML', {});
  }

  /**
   * Sets a value in the host application.
   * @param value - The value to set.
   * @param canvasReload - Optional flag to trigger canvas reload in the host.
   * @returns A Promise that resolves when the operation is complete.
   */
  async setValue(value: string, canvasReload?: boolean): Promise<void> {
    await this.request('pages.setValue', { value, canvasReload });
  }

  /**
   * Requests the host application to close the app.
   * @returns A Promise that resolves when the operation is complete.
   */
  async closeApp(): Promise<void> {
    await this.request('pages.closeApp', {});
  }

  /**
   * Sends the app's top-bar items to the host. A host that has said what it supports and doesn't
   * list `host.setNavbarItems` has no top bar for apps, so nothing is sent. Any other host is
   * asked; one without a top bar answers with an empty success.
   */
  private async setNavbarItems(navbarItems?: NavbarItemsProps): Promise<void> {
    if (!navbarItems) return;
    if (this.hostListsCapabilities && !this.supports('host.setNavbarItems')) return;
    await this.request('host.setNavbarItems', navbarItems);
  }

  private _unsubscribe(key: string): void {
    const state = this.stateManager.getQueryState(key);
    this.stateManager.decrementSubscriptionCount(key);
    if (this.stateManager.getSubscriptionCount(key) === 0) {
      state.unsubscribe?.();
      this.stateManager.removeQuery(key);
    }
  }

  /**
   * Cleans up all active subscriptions and resources.
   * Call this when the SDK instance is no longer needed.
   */
  destroy(): void {
    // Clean up all queries
    const keys = this.stateManager.getQueryKeys();
    for (const key of keys) {
      this._unsubscribe(key);
    }
  }
}
