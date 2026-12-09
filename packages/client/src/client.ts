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
 *   const client = await ClientSDK.init();
 *   const stop = client.watch('pages.context', render);
 */

import {
  CoreError,
  CoreSDK,
  ErrorCode,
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
  ClientSDKInitConfig,
  HostInfo,
  ListenerOptions,
  MutationOptions,
  QueryOptions,
  WatchOptions,
} from './types'; // This might be adjusted if you merge config changes
import { CLIENT_SDK } from './version';
import { fromProtocol1Host, isUrlStateAnswer, notSupportedByHost } from './compat/protocol-1';
import { resolveOrigin, sameOptions } from './options';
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
  /** The client `init()` created, kept so that a second `init()` gets the same one. */
  private static initialized?: {
    options: ClientSDKInitConfig;
    client: ClientSDK;
    promise: Promise<ClientSDK>;
  };

  private coreSdk: CoreSDK;
  private modules: Map<string, SDKModule> = new Map();
  /** Core's logger with this instance's `debug` and `logger` options. Core logs through the same options. */
  private logger: Logger;
  /** One entry per listener that `on()` or `watch()` added: the function that removes it. */
  private listeners = new Set<() => void>();
  /** What watches that started before the handshake do once it completes: ask for their value. */
  private afterConnect: Array<() => void> = [];
  /** The handshake, once `connect()` has started it. */
  private connecting?: Promise<void>;
  private destroyed = false;

  /**
   * Creates a client that is not connected yet. `ClientSDK.create()` does the same; most apps
   * call `ClientSDK.init()`, which also connects.
   *
   * @throws {CoreError} `INVALID_ORIGIN` when `origin` is not a URL, or can never be accepted
   */
  constructor(private options: ClientSDKInitConfig = {}) {
    this.logger = createLogger(options);
    const { targetOrigin, allowedOrigins } = resolveOrigin(options.origin, options.debug);
    const selfOrigin = window.location.origin;
    this.coreSdk = new CoreSDK({
      target: options.target ?? window.parent,
      targetOrigin,
      allowedOrigins,
      selfOrigin,
      timeout: options.timeout,
      debug: options.debug,
      logger: options.logger,
    });
    for (const module of options.modules ?? []) this.registerModule(module);

    // From here on the client takes nothing from the host until its handshake is answered.
    this.coreSdk.initialize({
      type: 'client',
      targetOrigin,
      selfOrigin,
      version: '1',
      protocol: PROTOCOL_VERSION,
      sdk: CLIENT_SDK,
    });
  }

  /**
   * Creates a client without connecting it, for an app that wants its listeners in place before
   * the first event can arrive. Call `connect()` afterwards.
   *
   * @example
   * ```typescript
   * const client = ClientSDK.create();
   * client.on('pages.content.fieldsUpdated', onFields);
   * client.watch('pages.context', render);
   * await client.connect();
   * ```
   */
  static create(options: ClientSDKInitConfig = {}): ClientSDK {
    return new ClientSDK(options);
  }

  /**
   * Creates a client, connects it to the host and resolves with it.
   *
   * Without `origin` the client accepts a production Sitecore host. See `ClientSDKInitConfig` for
   * the other options.
   *
   * A second call with the same options resolves with the same client, also while the first call
   * is still connecting, so an app that initializes twice (React StrictMode mounts twice in
   * development) gets one connection. A call with other options rejects with
   * `ALREADY_INITIALIZED`: call `destroy()` on the first client before that, or use
   * `ClientSDK.create()` for a second client.
   *
   * @returns A Promise that resolves with the connected client
   * @throws {CoreError} `HANDSHAKE_FAILED` when no host answers within `timeout`
   *
   * @example
   * ```typescript
   * const client = await ClientSDK.init();
   * // Stricter: only this host
   * const client = await ClientSDK.init({ origin: 'https://pages.sitecorecloud.io' });
   * ```
   */
  static init(options: ClientSDKInitConfig = {}): Promise<ClientSDK> {
    const current = ClientSDK.initialized;
    if (current) {
      if (sameOptions(current.options, options)) return current.promise;
      return Promise.reject(
        new CoreError(
          ErrorCode.ALREADY_INITIALIZED,
          'ClientSDK.init() was already called with other options',
          undefined,
          {
            suggestion:
              'Call ClientSDK.init() once and share the client. To change the options, call destroy() on the first client before; for a second client next to it, use ClientSDK.create().',
          },
        ),
      );
    }

    let client: ClientSDK;
    try {
      client = new ClientSDK(options);
    } catch (error) {
      return Promise.reject(error);
    }
    const entry = { options, client, promise: client.connect().then(() => client) };
    ClientSDK.initialized = entry;
    // A client that could not connect is gone: the next init() starts again.
    entry.promise.catch(() => {
      if (ClientSDK.initialized === entry) ClientSDK.initialized = undefined;
    });
    return entry.promise;
  }

  /**
   * Connects the client to the host: the handshake, then the top-bar items if there are any.
   * `ClientSDK.init()` calls it. Calling it again returns the same promise.
   *
   * A client that could not connect stops listening and can't be used; create a new one.
   *
   * @returns A Promise that resolves once the client is connected
   * @throws {CoreError} `HANDSHAKE_FAILED` when no host answers within `timeout`
   */
  connect(): Promise<void> {
    if (this.destroyed) return Promise.reject(this.destroyedError());
    this.connecting ??= this.handshake();
    return this.connecting;
  }

  private async handshake(): Promise<void> {
    try {
      this.logger.info('Client SDK initialized, performing handshake...');
      await this.coreSdk.connect();
      this.logger.info('Client handshake successful.');

      // The watches that were waiting for the connection ask for their value now.
      for (const ask of this.afterConnect.splice(0)) ask();
      await this.setNavbarItems(this.options.navbarItems);
    } catch (error) {
      // An app that destroys a client while it connects knows why the handshake ended.
      if (!this.destroyed) this.logger.error('Client handshake failed:', error);
      // Nothing can use this instance: stop listening, so a late answer finds nobody.
      this.coreSdk.destroy();
      throw error;
    }
  }

  /** The error of every call on a client after `destroy()`. */
  private destroyedError(action?: string): CoreError {
    return new CoreError(
      ErrorCode.NOT_CONNECTED,
      'This client was destroyed',
      undefined,
      {
        action,
        suggestion:
          'A client can not be used after destroy(). Create a new one with ClientSDK.init(), and call destroy() only when the app is done with the client.',
      },
    );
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
    if (this.destroyed) throw this.destroyedError(action.split(':')[0]);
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
            fetch: params?.fetch ?? ((input: globalThis.Request) => this.fetch(input, options)),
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
   * Asks the host for a value, once, and resolves with it. To follow a value the host updates,
   * use `watch()`.
   *
   * @param key - The query key identifying the resource (e.g. 'host.state', 'application.context')
   * @param options - Configuration for the query
   * @param options.params - Request parameters (headers, query, body)
   * @param options.timeoutMs - Custom timeout in milliseconds
   * @returns The host's answer
   * @throws {CoreError} When the host can't answer or fails. `code` says which; an action the
   * host does not have is `NOT_SUPPORTED`.
   *
   * @example
   * ```typescript
   * try {
   *   const app = await client.query('application.context');
   * } catch (error) {
   *   if (isCoreError(error)) showError(error.message, error.suggestion);
   * }
   * ```
   */
  async query<K extends QueryKey>(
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
      // The caller gets the error, so it is not also reported as one on the console.
      this.logger.debug(`Query (${key}) error:`, error);
      throw error;
    }
  }

  /**
   * Asks the host to change something, and resolves with its answer.
   *
   * @param key - The mutation key identifying the resource (e.g. 'pages.context', 'application.urlState')
   * @param options - Configuration for the mutation
   * @param options.params - Request parameters (headers, query, body)
   * @param options.timeoutMs - Custom timeout in milliseconds
   * @returns The host's answer
   * @throws {CoreError} When the host can't perform the change or fails
   *
   * @example
   * ```typescript
   * await client.mutate('application.urlState', { params: { state: { tab: 'seo' } } });
   * ```
   */
  async mutate<K extends MutationKey>(
    key: K,
    mutationOptions?: MutationOptions<K>,
  ): Promise<MutationMap[K]['response']> {
    const { request, operation } = this.resolveOperation(key as string, 'mutation');
    const { params, timeoutMs } = mutationOptions || {};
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
      return data;
    } catch (error) {
      // The caller gets the error, so it is not also reported as one on the console.
      this.logger.debug(`Mutation (${key}) error:`, error);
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
    if (this.destroyed) throw this.destroyedError();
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
      this.query(key).then(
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
    if (this.destroyed) throw this.destroyedError();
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

  /**
   * Sends an HTTP request to a Sitecore API through the host, and resolves with the response.
   *
   * This is the transport of the API package (`@sitecore-marketplace-sdk/api`); apps normally call
   * its typed methods instead. The host adds the user's access token and forwards the request
   * through the Sitecore edge proxy. It forwards to Sitecore APIs only: the path, query and hash of
   * the request's URL are sent, and its origin is not, so the request can't reach another server.
   *
   * Like the browser's `fetch`, it resolves with the response for every HTTP status, 4xx and 5xx
   * included: check `response.ok`. The host reads the whole body before it answers, so a
   * streamed response arrives complete.
   *
   * On the wire this is the `host.request` action, which is also its capability name:
   * `client.supports('host.request')`.
   *
   * @param request - The request. Its method, headers and body are sent with the path of its URL.
   * @param options.timeoutMs - How long to wait for the host's answer, instead of the client's `timeout`
   * @returns The response of the API
   * @throws {CoreError} When the host can't send the request or does not answer: `NOT_SUPPORTED`
   * in a host that can't call APIs for apps, `TIMEOUT`, or the host's own error
   *
   * @example
   * ```typescript
   * const response = await client.fetch(
   *   new Request('https://edge-platform.sitecorecloud.io/v1/sites?sitecoreContextId=' + contextId),
   * );
   * if (response.ok) render(await response.json());
   * ```
   */
  async fetch(request: globalThis.Request, options?: { timeoutMs?: number }): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname + url.search + url.hash;

    const method = request.method || 'GET';
    const headers = request?.headers ? Object.fromEntries(new Headers(request.headers)) : undefined;
    const body = await request.arrayBuffer();

    const genericRequest: GenericRequestData = {
      body: body.byteLength > 0 ? body : undefined,
      headers,
      method,
      path,
      requiresAuth: true,
    };

    const response = await this.request<GenericRequestData, GenericResponseData>(
      'host.request',
      genericRequest,
      options,
    );
    const status = response.status || 200;
    // A response with one of these statuses has no body, and `Response` refuses to take one.
    const withoutBody = status === 204 || status === 205 || status === 304;
    return new Response(withoutBody ? null : response.body, {
      headers: response.headers || {},
      status,
      statusText: response.statusText || '',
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
      throw new CoreError(ErrorCode.INVALID_REQUEST, 'URL is required for navigateToExternalUrl', undefined, {
        action: 'host.navigateTo.externalUrl',
      });
    }

    const payload: ExternalUrlPayload = { url, newTab };
    await this.request('host.navigateTo.externalUrl', payload);
  }

  /**
   * Tells the host the app's current route, so the host can keep it in its own URL: a reload of
   * the host page, or a link someone shares, then opens the app on the same screen.
   *
   * Call it whenever the app's route changes. The host saves the route at the `standalone` and
   * `xmc:fullscreen` extension points and ignores it at the others. Nothing is answered, so the
   * call returns at once. It does not navigate, and it is not what `on('host.route')` listens for:
   * that event is the host asking the app to show a route.
   *
   * @param path - The app's route, such as `'/reports/42?tab=seo'`: path, query and hash
   * @throws {CoreError} `INVALID_REQUEST` for an empty path, `NOT_CONNECTED` before the client
   * is connected
   *
   * @example
   * ```typescript
   * // React Router: keep the host URL in step with the app's route
   * useEffect(() => client.setRoute(location.pathname + location.search + location.hash), [location]);
   * ```
   */
  setRoute(path: string): void {
    if (this.destroyed) throw this.destroyedError();
    if (!path) {
      throw new CoreError(ErrorCode.INVALID_REQUEST, 'A path is required for setRoute');
    }
    this.logger.debug(`Sending the app's route to the host: ${path}`);
    this.coreSdk.emit('client.route', { route: path });
  }

  /**
   * Requests the current value of the custom field from the host application.
   * @returns A Promise resolving to the value returned by the host.
   */
  async getValue(): Promise<string> {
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
   * Ends this client. Call it when the app is done with the client, for example when it unmounts.
   *
   * It removes every listener that `on()` and `watch()` added and stops listening to the host. A
   * request that still waits for its answer, and a `connect()` that still waits for the host,
   * reject with `NOT_CONNECTED`.
   *
   * The client can't be used afterwards: its methods fail with `NOT_CONNECTED`. The next
   * `ClientSDK.init()` creates a new client. Calling `destroy()` again does nothing.
   */
  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    for (const off of [...this.listeners]) off();
    this.afterConnect = [];
    this.coreSdk.destroy();
    // The next ClientSDK.init() creates a new client.
    if (ClientSDK.initialized?.client === this) ClientSDK.initialized = undefined;
  }
}
