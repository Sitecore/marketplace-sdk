# @sitecore-marketplace-sdk/client

## 1.0.0-next.0

### Major Changes

- 1bbfc09: Client 1.0: one way to hear from the host, requests that return data and throw, a safe default for `origin`, and types that match what hosts send. The steps to move an app are in [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md), and `npx @sitecore-marketplace-sdk/codemod v1 ./src` makes most of the changes.

  **Hearing from the host: `on()` and `watch()`**

  - New `client.on(event, handler, { signal? })` listens for an event the host sends: `pages.context`, `pages.content.fieldsUpdated`, `pages.content.layoutUpdated` or `host.route`. The event names and their payloads are typed by `EventMap`; another name is a compile error. It returns a function that removes the listener, and that function can be called more than once.
  - New `client.watch(key, handler, { signal?, onError? })` follows a value the host both answers and updates. Today that is `pages.context`. The handler gets the current value, then each update, in order. It listens first and asks second, and drops an answer that arrives after an update. It returns a function that stops the watch.
  - **Removed:** `client.subscribe()`. Use `client.on()`.
  - **Removed:** `client.query(key, { subscribe, onSuccess, onError })`. Use `client.watch()` for `pages.context`. `host.state` can still be read with `client.query('host.state')`; no host sends updates for it.
  - **Removed:** the `events` option of `ClientSDK.init()` (`onPageContextUpdate`, `onRouteUpdate`). After `init`, use `client.on('pages.context', …)` for the updates only, as `onPageContextUpdate` got them, or `client.watch('pages.context', …)` to also get the current value; and `client.on('host.route', ({ route }) => …)`.
  - **Removed types:** `SubscribeOptions`, `SubscribeMap`, `SubscribeKey`, `StateQueryResult`, the `subscribe` flag of every `QueryMap` and `MutationMap` entry, and `unsubscribe` on the result of a query.
  - `client.destroy()` removes every listener that `on()` and `watch()` added.
  - The names on the wire are the same, so this works in every host that is deployed today.

  **Requests return the data and throw**

  - **Changed:** `client.query()` resolves with the host's answer itself and rejects with a `CoreError` when the request fails. In 0.x it resolved with `{ data, error, isError, isSuccess, isLoading, status, refetch }`, also for a failure. Read the answer directly (`const app = await client.query('application.context')`) and catch the error.
  - **Changed:** `client.mutate()` no longer takes `onSuccess` and `onError`. It resolves with the answer and rejects with the error, as before; await it instead.
  - **Removed types:** `QueryResult`, `BaseQueryResult`, `QueryStatus`, `BaseQueryOptions` and `BaseMutationOptions`. `QueryOptions` and `MutationOptions` hold `params` and `timeoutMs`. Loading state belongs to the app.
  - `navigateToExternalUrl('')` rejects with a `CoreError` (`INVALID_REQUEST`); it was a plain `Error` with the same message.
  - A failed query or mutation is no longer logged as an error: the caller gets the error. With `debug: true` it is logged at debug level.

  **Connecting: a safe default for `origin`, `create()` and `connect()`**

  - **Changed:** without `origin`, the client accepts a host on the production Sitecore domains only: `sitecorecloud.io` and `sitecorecloud.app`, and their subdomains. In 0.x it also accepted `sitecore-staging.cloud`, in every build. The staging domain is now accepted only when `debug` is on or the app itself runs on `localhost`. **An app that is shown in a staging host from a deployed build must pass that host's URL as `origin`, or turn on `debug`.** Apps in production hosts need no change.
  - `origin` can be `'sitecore'` (the default, as above), the URL of one host, an array of URLs, or `'self'` for a host that runs in the app's own page during development. `'sitecore'` can be an entry of the array. A value that is not a URL fails at once with `INVALID_ORIGIN`.
  - `ClientSDK.init()` can be called without arguments: `target` is optional and defaults to `window.parent`.
  - New `ClientSDK.create(options)` creates a client without connecting it, and `client.connect()` connects it, for an app that wants its listeners in place before the first event can arrive. `new ClientSDK(options)` takes the same options as `ClientSDK.init()`.
  - **Changed:** a second `ClientSDK.init()` with the same options resolves with the same client, also while the first call is still connecting. It used to create a second connection. With other options it rejects with `ALREADY_INITIALIZED`; call `destroy()` on the first client before, or use `ClientSDK.create()` for a second client. After a failed `init()`, or after `destroy()`, `init()` starts again.
  - **Removed:** `client.initialize()` (use `client.connect()`), and the `ClientSDKConfig` type with its `targetOrigin` and `selfOrigin` (use `ClientSDKInitConfig`).
  - A client that is created and not yet connected takes nothing from the host: an event that arrives before the handshake is answered is dropped with a warning. A `watch()` that started before asks for its value once the client is connected.
  - The top-bar items are sent by `connect()`, after the handshake. When the host fails that request, `connect()` rejects and the client stops listening.
  - Core: new `allowedOrigins` option for a client that is given no `targetOrigin`, and the lists `SITECORE_ORIGINS` and `SITECORE_STAGING_ORIGINS`. **Changed:** such a client no longer accepts the staging domain by default, and it takes the host's origin only from a handshake of its `target` window: another frame on an allowed domain can no longer set it.

  **No `window` global, and a `destroy()` that ends the client**

  - **Removed:** `ClientSDK.init()` no longer writes `window.sitecore_marketplace__clientSdk`. Keep the client it resolves with. Only the 0.x `xmc` and `ai` packages read the global, and they can't be used with this client.
  - **Removed:** the `modules` option of `ClientSDK.init()` and the `SDKModule` type. `@sitecore-marketplace-sdk/api` replaces the `xmc` and `ai` modules: create its client with `createAPIClient(client)`. A module of the app sends its requests with `client.fetch()`. A key such as `xmc.sites.listSites` now fails at once with `NOT_SUPPORTED`, and the error's suggestion names `createAPIClient(client)`.
  - **Changed:** `client.destroy()` now ends the client: it removes every listener, stops listening to the host, and rejects the requests that still wait for an answer, and a `connect()` that still waits for the host, with `NOT_CONNECTED`. In 0.x it only removed the query subscriptions.
  - A destroyed client can't be used: its requests and `connect()` reject, and `on()` and `watch()` throw, with `NOT_CONNECTED` ("This client was destroyed"). The next `ClientSDK.init()` creates a new client. `destroy()` can be called more than once.
  - Several clients can live in one window, each created with `ClientSDK.create()`.

  **`client.fetch()`: an HTTP request through the host**

  - New `client.fetch(request, { timeoutMs? })` sends an HTTP request to a Sitecore API through the host and resolves with the `Response`. It is the transport of the API package; apps normally call that package's typed methods. Like the browser's `fetch`, it resolves for every HTTP status, 4xx and 5xx included, and rejects with a `CoreError` when the host can't send the request. Nothing new is sent: it is the `host.request` action that modules have used since 0.x, through what was a private method. The host forwards to Sitecore APIs only, through the edge proxy; the origin of the request's URL is not sent.
  - A response with status 204, 205 or 304 resolves without a body. It used to fail inside the client when the host sent an empty body with it.
  - In a host that can't call APIs for apps, because the host app gave it no way to get a token, it rejects with `NOT_SUPPORTED`. A host on 2.7 or earlier answers with `EXECUTION_ERROR` "Authentication required but getAccessToken method not provided.", which the client reads as `NOT_SUPPORTED`.

  **The route APIs**

  - **Renamed:** `await client.emitRouteEvent(route)` is `client.setRoute(path)`. It tells the host the app's current route, which the host keeps in its own URL at the `standalone` and `xmc:fullscreen` extension points, so a reload reopens the app there. It returns nothing and is not a promise. An empty path throws a `CoreError` (`INVALID_REQUEST`); it was a plain `Error` in a rejected promise. The message on the wire, `client.route`, is the same.
  - **Removed:** the `host.route` entry of `QueryMap`, so `client.query('host.route')` no longer compiles. No host ever answered it.
  - The `host.route` event, which the Portal sends when the user picks one of the app's top-bar items, is `client.on('host.route', ({ route }) => …)`.

  **Types that match what hosts send**

  - **Removed:** the `host.user` entry of `QueryMap`. The host method behind it is deprecated. Read the user from `client.query('host.state')` (`userInfo`), or use `application.context`.
  - **Changed:** `HostState` is keyed by extension point: `HostState<'xmc:pages:contextpanel'>`, or `HostState<AllowedExtensionPoints.xmcPagesContextPanel>`, is `PagesHostState`. `HostStateMap` lists the type of each extension point, and `StandaloneHostState` and `FullscreenHostState` are new. `AppType` and the old conditional `HostState<'portal' | 'xmc:xmapps' | 'xmc:pages-contextview'>` are removed.
  - **Renamed:** `XmcPagesContextViewHostState` is `PagesHostState`, `XmcPagesContextViewTenantInfo` is `HostTenantInfo`, and `XmcPagesContextViewUserInfo` is `HostUserInfo`, which also declares the Sitecore Cloud claims hosts send.
  - **Removed:** `XmcXmAppsHostState` (`environment`, `language`): no host answers `host.state` with it.
  - **Removed:** `[key: string]: any` from the host state types, `SiteContext`, and core's `PagesContext`, `PagesContextSiteInfo`, `PagesContextPageInfo` and `PageInfoPageVersion`, at every level. A field the types don't declare is a compile error. Fields Pages sends that only the index signature covered are declared: `hasPresentation` and `templateId` on the page; `hostnames`, `scheme`, `targetHostname`, `renderingHostName` and `mediaRoot` on the site.
  - **Changed:** the parts of the Pages context that were `any` are `unknown`: `fields`, `workflow`, `ancestors`, `layoutEditingKind`, `children`, `insertOptions`, `hosts`, `errorPagesConfiguration`, and `versions` of a page version. Check the value before using it.
  - **Changed:** `NavBarItem.icon` is a `string`, the URL of the icon. It was typed as a DOM `Element`, which can't be sent to the host.
  - **Changed:** `client.getValue()` resolves with a `string`. It was `any`.
  - `NavBarItem`, `SiteContext` and `PagesContextPageInfo` are exported, and so is `AllowedExtensionPoints`.
  - **Removed:** `ApplicationMetadata` and `objectToJsonArrayBuffer`. Nothing used them.

- 079b3b1: Core 1.0: the deprecated types are gone, and the context types only accept the fields they declare. The steps to move an app are in [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md).

  **Types (breaking at compile time)**

  - Removed the deprecated names: `AllowedTouchpoints` (use `AllowedExtensionPoints`), `ApplicationTouchpointContext` and `ApplicationTouchpointMetaContext` (use `ApplicationExtensionPointContext` and `ApplicationExtensionPointMetaContext`), and the `resources` and `touchpoints` fields of `ApplicationContext` and `ApplicationRuntimeContext` (use `resourceAccess` and `extensionPoints`). Hosts still send the old fields, so an app that has not migrated keeps working until it is rebuilt.
  - Removed `[key: string]: any` from `ApplicationContext`, `ApplicationRuntimeContext`, `ApplicationExtensionPointContext`, `ApplicationExtensionPointMetaContext`, `ApplicationResourceContext` and the permission types. A field the types don't declare, such as `ctx.resources` or a typo, is now a compile error instead of `any`.
  - `MarketplaceAppTenantId` is now `marketplaceAppTenantId`, which is the name hosts send. The old name was always `undefined` at run time.
  - `Permissions` is now `AppPermissions`; the old name hid the DOM `Permissions` type.
  - `ApplicationContext` declares `developer`, which hosts already send.
  - Fields that hosts send as `null` when they are empty are typed `| null`: `iconUrl`, `state`, `marketplaceAppTenantId` and `developer` of the application context, and `route` of an extension point. A check such as `ctx.state !== undefined` is true for `null`, so use `ctx.state != null` or `?.`. Nothing changes at run time.
  - Removed exports nothing used: `MessageHandler`, `HandshakeResponse`, `IframeMetadata`, `BaseHostSchema`, `SecurityConfig`, `PortalSchema`, `AdditionalData`.

  **Handshake: the app learns what the host can do**

  - The client sends its handshake protocol (2) and its name and version, and reads the host's. `client.host` is `{ protocol, version, capabilities }`. A host on host-sdk 2.7 or earlier sends none of it and reads as `{ protocol: 1, version: undefined, capabilities: [] }`; such a host ignores the new fields.
  - `client.supports('application.urlState')` says whether the host lists an action. On a host that lists its capabilities, calling an action it doesn't list fails at once with `NOT_SUPPORTED`, without a round trip, and `navbarItems` are only sent to a host that lists `host.setNavbarItems`.
  - A host that reports protocol 2 without a list of capabilities is asked like an older host: nothing is refused locally.
  - With an older host the client still asks, and reports "this host can't do that" as `NOT_SUPPORTED` too: when the host answers `METHOD_NOT_FOUND`, or `EXECUTION_ERROR` with "… method is not implemented".
  - **Changed:** URL state on a host without it now fails with `NOT_SUPPORTED`. It was `METHOD_NOT_FOUND`.
  - Core only completes a handshake on the answer to an init it sent, and fails with `HANDSHAKE_FAILED` when the host answers `success: false`.

  **Errors that say what failed and what to do**

  - Every `CoreError` of a known code has a `suggestion` and a `docsUrl`, and carries its `action` where one is known. An error from a host that sends neither gets the suggestion of its code and the action of the request.
  - **Changed messages:** a request that gets no answer fails with `Request "pages.context" timed out after 30000 ms` (it was `Request timed out`, with the text in `details`), and `details` is now `{ action, timeoutMs }`. Match errors on `code`, not on the message.
  - **Changed code:** a handshake nobody answers fails with `HANDSHAKE_FAILED`. It was `TIMEOUT`.
  - `CoreError.timeout()` takes `{ action, timeoutMs }`, `CoreError.handshakeFailed()` takes `{ timeoutMs, reason }`, `CoreError.methodNotFound()` takes the action, and `CoreError.tokenError()` is new. The message of a `CoreError` is optional: each code has one.
  - New `isCoreError(error)`, also exported by the client. It recognises an SDK error created by another bundled copy of core, where `instanceof CoreError` is `false`.
  - Removed the error codes nothing ever raised: `CONNECTION_ERROR`, `SUBSCRIPTION_ERROR`, `HOST_NOT_READY` and `CLIENT_NOT_READY`.

  **Logging: quiet by default**

  - Core and the client log through one logger, exported by core as `createLogger`. By default they log warnings and errors only. `debug: true` in `ClientSDK.init()`, or in the core config, logs everything. In 0.x the client logged every request, and core every message, with their payloads.
  - Answers to queries and mutations are logged at debug level only. They were logged at info level.
  - New `logger` option: an object with `debug`, `info`, `warn` and `error` receives the lines instead of `console`. The `Logger` type is exported by core and by the client.
  - A message that reaches a client before its handshake is answered is logged without its payload: an event as a warning, a request at debug level only. A host that checks the connection with a request, or a second client on the same page, no longer puts a warning in the console.
  - Log lines of the client no longer start with `DEBUG:`, `INFO:`, `WARN:` or `ERROR:`.

  **Start-up, teardown and hardening**

  - **Timing:** the handshake waits for the configured `timeout` (30 seconds by default) and then fails with `HANDSHAKE_FAILED`. It gave up after a fixed 22 seconds, whatever the `timeout`. The init is still sent again every 4 seconds until a host answers. An app that sets a short `timeout` now also has a short handshake.
  - `CoreSDK.destroy()` rejects the requests that still wait for an answer, and a `connect()` that still waits for the host, with `NOT_CONNECTED` ("SDK destroyed"). Before, those promises never settled, and a handshake in progress kept sending inits. `ClientSDK.destroy()` calls it.
  - A handshake that failed stays failed: a late answer from the host no longer connects a client whose `ClientSDK.init()` has already rejected, and that client stops listening.
  - Messages are accepted from `https:` origins only, plus `http:` for a page on the same machine (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`), which is how apps and hosts run during development. `http://x.sitecorecloud.io` used to pass the default allow-list. An `origin` that can never be accepted now fails at initialization with `INVALID_ORIGIN`.
  - A window message that is `null` or not an object is ignored. It used to throw inside the SDK's listener.
  - Core's bundles are minified.

- 12085bf: Node.js 22 or later, fewer dependencies, and types that resolve in every TypeScript module mode.

  - **Node.js 22 or later.** `engines.node` is now `>=22` on both packages. The client said `>=16` and core said nothing. Node.js 20 reached end of life in April 2026. Installing on an older Node.js prints a warning with npm and pnpm, and fails with Yarn 1 or when `engine-strict` is set. The browser bundles are unchanged; at run time only apps that load the SDK on a server need Node.js 22.
  - **Fewer installed packages.** Core no longer depends on `uuid`. Message IDs come from `crypto.randomUUID()`, with `crypto.getRandomValues()` as the fallback on pages that aren't served over HTTPS. `tslib` is no longer a dependency of core or the client; neither imported it.
  - **Types.** `exports` lists `types` first, with `index.d.ts` for `import` and `index.d.cts` for `require`. Each is a single file, so `node16`, `nodenext` and `bundler` resolution all find the right types. The exported types are the same as before. The other `dist/*.d.ts` files are gone, so a deep import such as `@sitecore-marketplace-sdk/core/dist/types` no longer resolves; import from the package root.
  - **Core range.** The client depends on core with a caret range instead of one exact version.

  What an app checks before it upgrades is in [Migrating to v1, before you start](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#before-you-start).

### Patch Changes

- Updated dependencies [f56bb3b]
- Updated dependencies [1bbfc09]
- Updated dependencies [079b3b1]
- Updated dependencies [12085bf]
  - @sitecore-marketplace-sdk/core@1.0.0-next.0

## 0.5.1

### Patch Changes

- a20f5a5: Publish the CommonJS build as `dist/index.cjs` so `require()` loads it when the package is marked as an ES module. The client depends on the workspace core, so the release uses that fixed build.
- Updated dependencies [a20f5a5]
  - @sitecore-marketplace-sdk/core@0.5.1

## 0.5.0

### Minor Changes

- a644338: Add `application.urlState` to `QueryMap` and `MutationMap`, so apps can save view state in the host URL with `client.mutate('application.urlState', { params: { state } })` and read it with `client.query('application.urlState')`. The state is checked before it's sent, then sent alone as plain JSON, so a Proxy state such as a Vue `reactive` object works. Hosts without support give a clear "not supported" error instead of an empty success. URL state is never logged. `CoreError`, `ErrorCode`, `UrlStateErrorReason` and the URL state types are now exported. Requires `@sitecore-marketplace-sdk/core` 0.5.0.

### Patch Changes

- d9d8b5d: Add per-request timeout support to the core bridge and the experimental XMC and AI clients

## 0.4.1

### Patch Changes

- ab11188: Remove unused dependencies, including the unused `uuid` runtime dependency.

## 0.4.0

### Minor Changes

- cced3ac: Add `getPageHTML` method

## 0.3.6

### Patch Changes

- c19e065: Update Core dependency to 0.3.5

## 0.3.5

### Patch Changes

- b87453a: Update core dependency to 0.3.4

## 0.3.4

### Patch Changes

- 2779684: Upgrade test tooling to Vitest 4 and apply security overrides for postcss, fast-uri, ws, turbo, uuid, and tmp.
- 78d923f: Fix security vulnerability
- Updated dependencies [2779684]
- Updated dependencies [78d923f]
  - @sitecore-marketplace-sdk/core@0.3.4

## 0.3.3

### Patch Changes

- 76ac0c2: Bump `@sitecore-marketplace-sdk/core` dependency to `0.3.3`

## 0.3.2

### Patch Changes

- 9bd1985: Update core dependency to fix vulnerability issues

## 0.3.1

### Patch Changes

- 62064ff: Fixes: Use of externally-controlled format string in log

## 0.3.0

### Minor Changes

- 3b308a9: Updated pages context response with enhanced type definitions for site and page information, adding new fields and improving structure.
- 0a7363e: Clients can subscribe to `pages.content.layoutUpdated` and `pages.content.fieldsUpdated` events using the new `subscribe` method.

## 0.2.2

### Patch Changes

- e4ac5c7: Update core dependency to pick up added ApplicationContext fields and ApplicationRuntimeContext field: organizationId and marketplaceAppTenantId (both optional).

## 0.2.0

### Minor Changes

- ff3ca07: Updated application context response with improved property naming and enhanced type definitions

  **🔄 What's Changed in Application Context Response:**

  When you call `client.query('application.context')`, the response now includes updated property names for better clarity:

  **New Property Names (Recommended):**

  ```typescript
  const context = await client.query('application.context');

  // ✅ New: resourceAccess (replaces resources)
  context.data.resourceAccess; // Array of resource access information

  // ✅ New: extensionPoints (replaces touchpoints)
  context.data.extensionPoints; // Array of available extension points
  ```

  **Legacy Properties (Still Supported):**

  ```typescript
  // ⚠️ Deprecated but still works: resources
  context.data.resources; // Still returns resource data

  // ⚠️ Deprecated but still works: touchpoints
  context.data.touchpoints; // Still returns extension point data
  ```

  **📋 Updated Response Structure:**

  ```typescript
  // Application context now returns both old and new properties
  interface ApplicationContext {
    // Resource access information
    resourceAccess: ApplicationResourceContext[]; // ✅ New name
    resources: ApplicationResourceContext[]; // ⚠️ Deprecated

    // Extension points information
    extensionPoints: ApplicationExtensionPointContext[]; // ✅ New name
    touchpoints: ApplicationTouchpointContext[]; // ⚠️ Deprecated

    // Other properties remain unchanged
    id: string;
    name: string;
    url: string;
    // ... etc
  }
  ```

  **✅ Full Backward Compatibility:**

  Your existing code continues to work without any changes:

  - ✅ All existing property access (`resources`, `touchpoints`) functions normally
  - ✅ No breaking changes to response structure
  - ✅ Both old and new properties are available in every response
  - ✅ Update at your own pace - no migration pressure

  **🚀 Benefits of New Names:**

  - **`resourceAccess`**: More accurately describes granted access permissions
  - **`extensionPoints`**: Better describes integration points in your application
  - **Consistency**: Aligns with modern naming conventions across Sitecore products
  - **Clarity**: More descriptive names improve code readability

  **📖 Migration Examples:**

  ```typescript
  // Before (still works)
  const resources = context.data.resources;
  const touchpoints = context.data.touchpoints;

  resources.forEach((resource) => {
    console.log(`Access to: ${resource.resourceId}`);
  });

  touchpoints.forEach((touchpoint) => {
    console.log(`Extension point: ${touchpoint.touchpointId}`);
  });

  // After (recommended for new code)
  const resourceAccess = context.data.resourceAccess;
  const extensionPoints = context.data.extensionPoints;

  resourceAccess.forEach((access) => {
    console.log(`Access to: ${access.resourceId}`);
  });

  extensionPoints.forEach((point) => {
    console.log(`Extension point: ${point.extensionPointId}`);
  });
  ```

  **🔧 Recommended Migration Path:**

  1. **Immediate**: No action required - existing code continues working
  2. **New Code**: Use `resourceAccess` and `extensionPoints` for new implementations
  3. **Gradual Updates**: Update existing code when convenient during regular maintenance
  4. **IDE Benefits**: New property names provide better IntelliSense and type checking

  This update improves the clarity of your application context data while maintaining complete backward compatibility.

## 0.1.4

### Patch Changes

- d385577: Make the origin field in the client SDK init method optional.
- 7f64b54: Adds support for SiteContext query
- b48590c: Added new mutation key to support update Pages context
- da1106f: Introduces custom field support in client
- Updated dependencies [d385577]
  - @sitecore-marketplace-sdk/core@0.1.4

## 0.1.2

### Patch Changes

- a90ac03: Emit route event support: Enables applications to raise route change events to the host application.
- 8ac41c9: Improves intellisense support for clientSdk
- 5360a88: Fixes event subscription not working
- a90ac03: Pages canvas reload support: Adds ability to reload the Pages canvas.
