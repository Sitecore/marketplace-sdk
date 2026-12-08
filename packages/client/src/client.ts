/**
 * Client SDK provides high-level abstractions for interacting with the host application
 * via the Core SDK.
 *
 * - Queries ask the host for a value once.
 * - Mutations trigger host-side state changes or HTTP requests.
 * - `on()` listens for an event the host sends, and `watch()` follows a value the host both
 *   answers and updates.
 *
 * Usage example:
 *   const client = await ClientSDK.init({
 *     origin: 'https://host.app',
 *     target: window.parent,
 *     timeout: 5000
 *   });
 *   const stop = client.watch('pages.context', render);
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
  ListenerOptions,
  MutationOptions,
  QueryOptions,
  QueryResult,
  WatchOptions,
} from './types'; // This might be adjusted if you merge config changes
import { CLIENT_SDK } from './version';
import { fromProtocol1Host, isUrlStateAnswer, notSupportedByHost } from './compat/protocol-1';
import type {
  EventMap,
  EventName,
  QueryKey,
  QueryMap,
  MutationKey,
  MutationMap,
  NavbarItemsProps,
  SDKModule,
  WatchKey,
} from './sdk-types';

/** A value as logged: URL state is never logged. */
const loggable = (key: string, value: unknown) =>
  key === URL_STATE_ACTION && value !== undefined ? '[redacted]' : value;

export class ClientSDK {
  private coreSdk: CoreSDK;
  private modules: Map<string, SDKModule> = new Map();
  /** Core's logger with this instance's `debug` and `logger` options. Core logs through the same options. */
  private logger: Logger;
  /** One entry per listener that `on()` or `watch()` added: the function that removes it. */
  private listeners = new Set<() => void>();
  /** What watches that started before the handshake do once it completes: ask for their value. */
  private afterConnect: Array<() => void> = [];

  constructor(private config: ClientSDKConfig) {
    this.logger = createLogger(config);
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
      // The watches that were waiting for the connection ask for their value now.
      for (const ask of this.afterConnect.splice(0)) ask();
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

  /**
   * Asks the host for a value, once. To follow a value the host updates, use `watch()`.
   *
   * @param key - The query key identifying the resource (e.g. 'host.state', 'application.context')
   * @param options - Configuration for the query
   * @param options.params - Request parameters (headers, query, body)
   * @param options.timeoutMs - Custom timeout in milliseconds
   *
   * @example
   * ```typescript
   * const { data } = await client.query('application.context');
   * ```
   */
  async query<K extends QueryKey>(key: K, queryOptions?: QueryOptions<K>): Promise<QueryResult<K>> {
    const refetch = () => this.query(key, queryOptions);
    try {
      const data = await this.ask(key, queryOptions);
      return {
        data,
        error: undefined,
        status: 'success',
        isLoading: false,
        isError: false,
        isSuccess: true,
        refetch,
      };
    } catch (error) {
      return {
        data: undefined,
        error: error as Error,
        status: 'error',
        isLoading: false,
        isError: true,
        isSuccess: false,
        refetch,
      };
    }
  }

  /** Sends a query and resolves with the host's answer, or rejects with its error. */
  private async ask<K extends QueryKey>(
    key: K,
    queryOptions?: QueryOptions<K>,
  ): Promise<QueryMap[K]['response']> {
    const { request, operation } = this.resolveOperation(key as string, 'query');
    const { params, timeoutMs } = queryOptions || {};
    this.logger.debug(
      `Query (${key}) initiated with params:`,
      loggable(key, params),
      `timeoutMs: ${timeoutMs}`,
    );

    try {
      const data = (await request(
        operation, params, ...(timeoutMs === undefined ? [] : [{ timeoutMs }]),
      )) as QueryMap[K]['response'];
      this.logger.debug(`Query (${key}) success:`, loggable(key, data));
      return data;
    } catch (error) {
      this.logger.error(`Query (${key}) error:`, error);
      throw error;
    }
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
   * Listens for an event the host sends. The events and their payloads are in `EventMap`.
   *
   * A listener can be added before the client is connected. Each call adds a listener of its
   * own, also for a handler that is already listening.
   *
   * @param event - The event's name, such as `'pages.content.fieldsUpdated'` or `'host.route'`
   * @param handler - Called with the payload each time the host sends the event
   * @param options.signal - Removes the listener when it aborts
   * @returns A function that removes the listener. Calling it again does nothing.
   *
   * @example
   * ```typescript
   * const off = client.on('pages.content.fieldsUpdated', ({ itemId, fields }) => refresh(itemId, fields));
   * // Later:
   * off();
   * ```
   */
  on<E extends EventName>(
    event: E,
    handler: (data: EventMap[E]) => void,
    options?: ListenerOptions,
  ): () => void {
    return this.listen<EventMap[E]>(event, handler, options?.signal);
  }

  /**
   * Follows a value the host both answers and updates: `handler` gets the current value, then
   * each update, in order.
   *
   * It listens first and asks second, so no update is missed in between. An answer that arrives
   * after an update is dropped: the update is the newer value. Asking is also what gives the app
   * the current value in a host that sent an update before the app was connected and does not
   * send it again (host-sdk 2.7 and earlier).
   *
   * A watch can start before the client is connected; it asks once the handshake completes.
   *
   * @param key - What to follow. Only `'pages.context'` is both a query and an event today.
   * @param handler - Called with the current value, then with each update
   * @param options.signal - Stops the watch when it aborts
   * @param options.onError - Called when the host could not be asked for the current value
   * @returns A function that stops the watch. Calling it again does nothing.
   *
   * @example
   * ```typescript
   * const stop = client.watch('pages.context', (context) => render(context.pageInfo));
   * // React: useEffect(() => client.watch('pages.context', setContext), [client]);
   * ```
   */
  watch<K extends WatchKey>(
    key: K,
    handler: (value: QueryMap[K]['response']) => void,
    options: WatchOptions = {},
  ): () => void {
    const { signal, onError } = options;
    if (signal?.aborted) return () => {};

    let stopped = false;
    /** An update has arrived: it is newer than an answer that is still on its way. */
    let updated = false;

    const stop = this.listen<QueryMap[K]['response']>(
      key,
      (value) => {
        updated = true;
        handler(value);
      },
      signal,
      () => {
        stopped = true;
      },
    );

    const ask = () => {
      if (stopped) return;
      this.ask(key).then(
        (value) => {
          if (stopped || updated) return;
          try {
            handler(value);
          } catch (error) {
            this.logger.error(`Error in the watch handler for ${key}:`, error);
          }
        },
        (error) => {
          if (stopped) return;
          if (onError) onError(error as Error);
          else this.logger.warn(`watch('${key}') could not read the current value:`, error);
        },
      );
    };
    if (this.coreSdk.isConnected()) ask();
    else this.afterConnect.push(ask);

    return stop;
  }

  /**
   * Adds one listener for an event and returns the function that removes it. `onRemove` runs when
   * the listener is removed, whoever removes it: the caller, the signal or `destroy()`.
   */
  private listen<T>(
    event: string,
    handler: (data: T) => void,
    signal?: AbortSignal,
    onRemove?: () => void,
  ): () => void {
    if (signal?.aborted) return () => {};

    // A function of its own per call: core keeps one entry per function, so two listeners with
    // the same handler would otherwise be one, and removing either would remove both.
    const removeFromCore = this.coreSdk.on<T>(event, (data) => handler(data));
    let listening = true;
    const off = () => {
      if (!listening) return;
      listening = false;
      removeFromCore();
      this.listeners.delete(off);
      signal?.removeEventListener('abort', off);
      onRemove?.();
    };
    this.listeners.add(off);
    signal?.addEventListener('abort', off, { once: true });
    return off;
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

  /**
   * Removes every listener that `on()` and `watch()` added.
   * Call this when the SDK instance is no longer needed.
   */
  destroy(): void {
    for (const off of [...this.listeners]) off();
    this.afterConnect = [];
  }
}
