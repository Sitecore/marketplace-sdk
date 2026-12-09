---
'@sitecore-marketplace-sdk/core': major
'@sitecore-marketplace-sdk/client': major
---

Client 1.0: one way to hear from the host, requests that return data and throw, a safe default for `origin`, and types that match what hosts send. The steps to move an app are in [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md), and `npx @sitecore-marketplace-sdk/codemod v1 ./src` makes most of the changes.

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
