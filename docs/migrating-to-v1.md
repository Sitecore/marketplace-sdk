# Migrating to Marketplace SDK v1

v1 is the first stable major version of the Marketplace SDK. It changes how an app connects to its host, hears from it, handles errors and calls Sitecore APIs, and it makes the types match what hosts send. Every breaking change of `@sitecore-marketplace-sdk/client` and `@sitecore-marketplace-sdk/core` is on this page, and the move from `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai` to `@sitecore-marketplace-sdk/api`.

Your migrated app runs in every Sitecore host that is deployed today. Nothing on this page needs a newer host.

> `xmc` and `ai` get no 1.0, and their 0.x releases can't be installed next to client 1.0: `@sitecore-marketplace-sdk/api` replaces both.

## How an app talks to its host in v1

| You want to | Use | Example |
| --- | --- | --- |
| Read something the host knows | `client.query`, by key | `await client.query('application.context')` |
| Follow a value the host updates | `client.watch`, by key | `client.watch('pages.context', render)` |
| Hear a host event | `client.on`, by event name | `client.on('host.route', ({ route }) => navigate(route))` |
| Change something in the host | `client.mutate`, by key | `await client.mutate('application.urlState', { params: { state } })` |
| Tell the host to do something | A `client` method | `client.closeApp()`, `client.setRoute(path)` |
| Call a Sitecore REST API | A method of the API client, the same on a server | `await api.sites.listSites({ query })` |

The keys and the direct methods keep their 0.x names. What changes is how results, errors and events arrive. Sitecore API calls change from keys to methods ([step 4](#step-4-call-sitecore-apis-through-the-api-client)).

## Before you start

- Node.js 22 or later for the build and for server code.
- Commit your work, then run the codemod **before** you upgrade the packages. It reads the 0.x types that are still installed to find what to rename.

  ```sh
  npx @sitecore-marketplace-sdk/codemod v1 ./src
  ```

  It rewrites the common patterns and marks what it can't rewrite safely with a `// TODO(v1): …` comment that says what to do. `--dry` writes nothing: it lists the files it would change and how many `TODO(v1)` comments each would get.

  - Run it once over every folder that holds app code, such as `./app ./lib` in an app without `src`.
  - It reads the `tsconfig.app.json` or `tsconfig.json` next to the first path or in a folder above it; `--tsconfig <file>` picks another. If it warns that it found no SDK types, install the app with its 0.x packages and run it again.
  - A file it lists as `Not migrated` is left unchanged: apply the steps below to it by hand.
  - Running it again is safe. It changes nothing it already migrated and adds no second `TODO(v1)`.
- Then upgrade, and follow the steps below for what the codemod marked and for what the compiler reports. Two things neither finds:
  - A query result your code only passes on whole, such as `const res = await client.query(key); setState(res)`, is now the data, not the 0.x result object. Check what receives it.
  - Code that compares `error.code` with `'METHOD_NOT_FOUND'` (now `NOT_SUPPORTED`, [step 3](#step-3-results-are-the-data-errors-throw)), or with `'TIMEOUT'` for `init` (now `HANDSHAKE_FAILED`, [step 1](#step-1-connect)).

  ```sh
  npm install @sitecore-marketplace-sdk/client@1
  # If the app calls Sitecore APIs:
  npm remove @sitecore-marketplace-sdk/xmc @sitecore-marketplace-sdk/ai
  npm install @sitecore-marketplace-sdk/api@1
  ```

  `core` is installed as a dependency of `client`. An app imports it only for types `client` doesn't re-export.

  The SDK no longer installs `uuid` or `tslib`: if your app imports either without listing it in its own `package.json`, add it. Import SDK types from the package root; a deep import such as `@sitecore-marketplace-sdk/core/dist/types` no longer resolves.

## Step 1: connect

```ts
// 0.x
const client = await ClientSDK.init({ target: window.parent });

// 1.0
const client = await ClientSDK.init();
```

**`origin` is the host your app may talk to.** You can leave it out. What that means has changed:

| `origin` | The app accepts as its host |
| --- | --- |
| Left out, or `'sitecore'` | A Sitecore host in production: a page on `sitecorecloud.io` or `sitecorecloud.app`. In 0.x this also included Sitecore's staging domain, `sitecore-staging.cloud`. In v1 staging is accepted only when `debug` is on or your app itself runs on `localhost`. |
| A URL, such as `'https://pages.sitecorecloud.io'` | Only that host. Stricter than the default. |
| An array of URLs | Any of those hosts. `'sitecore'` can be one of the entries. |
| `'self'` | The app's own origin, for a host that runs in the same page during development. |

**If your app is shown in a staging host from a deployed build, it no longer connects.** Pass that host's URL as `origin`, for example `origin: ['sitecore', 'https://pages-staging.sitecore-staging.cloud']`, or turn on `debug` in that build. An app in production hosts needs no change, and neither does an app you run on `localhost`.

Other things to know:

- `target` is optional and defaults to `window.parent`.
- `debug: true` logs everything the SDK does. By default it logs warnings and errors only.
- The app's page and its host must use `https:`. Plain `http:` works only on the developer's own machine: `localhost`, `*.localhost`, `127.0.0.1` and `[::1]`.
- `timeout` (30 seconds by default) is how long each request waits, and now also how long `init` waits for a host. 0.x always waited about 22 seconds for the host. A host answers once your app's page has loaded, so don't set a `timeout` shorter than your page takes to load.
- Outside a host, `init` rejects with `HANDSHAKE_FAILED`. It was `TIMEOUT`.

**Calling `init` twice.** A second `ClientSDK.init()` with the same options resolves with the same client, also while the first call is still connecting. React StrictMode mounts every component twice in development; this makes that safe without extra code, as long as a `logger` or `target` you pass is created once, outside the component: those are the same option only when they are the same object. A second call with other options rejects with `ALREADY_INITIALIZED`: call `destroy()` on the first client before, or create a second client with `ClientSDK.create()`.

**Listening before the first event.** `init` connects first, so your listeners are added after the connection exists. To have them in place earlier, create the client, add them, then connect:

```ts
const client = ClientSDK.create();
client.on('pages.content.fieldsUpdated', onFields);
client.watch('pages.context', render);
await client.connect();
```

## Step 2: hear from the host with `on()` and `watch()`

The three 0.x ways to receive host updates are replaced by two methods.

| 0.x | 1.0 |
| --- | --- |
| `ClientSDK.init({ events: { onPageContextUpdate: render } })` | `client.on('pages.context', render)` for the updates only, as before, or `client.watch('pages.context', render)` to also get the current value |
| `ClientSDK.init({ events: { onRouteUpdate: (route) => navigate(route) } })` | `client.on('host.route', ({ route }) => navigate(route))` |
| `client.subscribe('pages.content.fieldsUpdated', { onData: onFields })` | `client.on('pages.content.fieldsUpdated', onFields)` |
| `client.query('pages.context', { subscribe: true, onSuccess: render, onError })` | `client.watch('pages.context', render, { onError })` |
| `client.query('host.state', { subscribe: true })` | `client.query('host.state')`. No host sends updates for it. |
| `result.unsubscribe()` | Call the function `on()` or `watch()` returned |

- **`client.on(event, handler)`** listens for an event. The events are `pages.context`, `pages.content.fieldsUpdated`, `pages.content.layoutUpdated` and `host.route`; another name is a compile error, and each handler gets a typed payload.
- **`client.watch(key, handler)`** follows a value the host both answers and updates. Today that is `pages.context`. The handler gets the current value, then every update, in order.

Which one to use:

- You render the value, such as the page that is open in the editor: `watch`.
- You react to something that happened, such as fields being saved or a click in the top bar: `on`.
- You need a value once: `query`.

Why not `on` plus `query` yourself? An event never gives you the current value, and the answer to a query can arrive after a newer event and overwrite it. `watch` listens first, asks second, and drops an answer that arrives after an update.

Both return a function that removes the listener. It can be called more than once, and both methods also take an `AbortSignal`:

```ts
const stop = client.watch('pages.context', render);
const off = client.on('pages.content.fieldsUpdated', onFields);
// later
stop();
off();

// React: one effect per listener, cleaned up on unmount
useEffect(() => client.watch('pages.context', setContext), [client]);
```

In a host that has no page context, such as the Cloud Portal, `watch('pages.context')` can't read a value. It tells `onError`, with a `NOT_SUPPORTED` error, and logs a warning when there is no `onError`:

```ts
client.watch('pages.context', render, {
  onError: (error) => showMessage('This app shows the page that is open in Pages.'),
});
```

## Step 3: results are the data; errors throw

`query` and `mutate` resolve with the host's answer and reject when the request fails. The result wrapper of 0.x (`data`, `error`, `isError`, `isSuccess`, `isLoading`, `status`, `refetch`) is gone.

```ts
// 0.x
const result = await client.query('application.context');
if (result.isError) return showError(result.error);
const app = result.data!;

// 1.0
try {
  const app = await client.query('application.context'); // ApplicationContext
} catch (error) {
  if (isCoreError(error)) showError(error.message, error.suggestion);
}
```

`mutate` no longer takes `onSuccess` and `onError`. It already threw in 0.x; await it:

```ts
// 0.x
await client.mutate('pages.reloadCanvas', { onSuccess: done, onError: failed });

// 1.0
try {
  await client.mutate('pages.reloadCanvas');
  done();
} catch (error) {
  failed(error);
}
```

Every error is a `CoreError` with a `code`, a message that names the action, a `suggestion` that says what to do, and a `docsUrl`. Three things changed for code that inspects errors:

| 0.x | 1.0 |
| --- | --- |
| Comparing `error.message` with `'Request timed out'` | Compare `error.code` with `'TIMEOUT'`. The message now names the action and the time. |
| `METHOD_NOT_FOUND`, or "… method is not implemented", for something the host can't do | `NOT_SUPPORTED`, in every host. This includes URL state in a host without it. |
| `error instanceof CoreError` | Still works. `isCoreError(error)` also works when a page has two copies of the SDK. |

To know up front whether a host can do something, ask `client.supports('application.urlState')`. It answers for hosts that list what they support; an older host lists nothing, so there it is `false` even for things that work. In code that must run in every host, call the action and handle `NOT_SUPPORTED`.

A failed request is no longer logged as an error on the console, because your code gets the error. With `debug: true` it is logged at debug level.

Loading state belongs to your app, or to a data library. `query` works with libraries that expect a promise that rejects, such as TanStack Query and SWR.

## Step 4: call Sitecore APIs through the API client

`@sitecore-marketplace-sdk/api` replaces `xmc` and `ai`. In the browser, create the API client from your `ClientSDK`. Calls go through the host, which adds the user's token, exactly as before. Every operation is now a typed method: you no longer pick `query` or `mutate` by the operation's HTTP method, which made GraphQL reads mutations in 0.x. `ClientSDK.init()` has no `modules` option in 1.0: remove it. An app's own module sends its requests with `client.fetch()` instead.

```ts
// 0.x
const client = await ClientSDK.init({ target: window.parent, modules: [XMC] });
const res = await client.query('xmc.sites.listSites', { params: { query: { sitecoreContextId } } });
if (res.isError) …; else if (res.data?.error) …; else renderSites(res.data?.data);

// 1.0
import { createAPIClient, isAPIError } from '@sitecore-marketplace-sdk/api';

const client = await ClientSDK.init({ target: window.parent });
const api = createAPIClient(client);
try {
  const sites = await api.sites.listSites({ query: { sitecoreContextId } });
  renderSites(sites);
} catch (error) {
  if (isAPIError(error) && error.status === 404) …;
}
```

On a server, the same calls with your app's own token:

```ts
// 0.x
const xmc = await experimental_createXMCClient({ getAccessToken });
const { data, error } = await xmc.sites.listSites({ query: { sitecoreContextId } });

// 1.0
import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

const api = createAPIServerClient({ getAccessToken }); // no await
const sites = await api.sites.listSites({ query: { sitecoreContextId } });
```

A call takes the `path`, `query`, `body`, `headers` and `signal` of the 0.x `params`, and `timeoutMs`. Another option there, such as `throwOnError` or `baseUrl`, is now a compile error: `baseUrl` is an option of the server client, and of `parseAs` only `'stream'` is left. A call resolves with the data: what 0.x had in `.data.data` for a `query`, and in `.data` for a `mutate` or a server call. When the API answers with an HTTP error status, the call rejects with an `APIError`, a `CoreError` with code `API_ERROR`. It carries `status`, `operation` (`'sites.listSites'`), the parsed `body`, the `requestId` the API sent and `retryable`. A request that can't be made rejects with a `CoreError`, such as `TIMEOUT`. For the response headers, pass `raw: true` to get `{ data, response }`.

| 0.x | 1.0 |
| --- | --- |
| `client.query('xmc.<api>.<operation>', { params })` | `api.<api>.<operation>(params)` |
| `client.mutate('xmc.<api>.<operation>', { params })` | `api.<api>.<operation>(params)` |
| `client.mutate('ai.skills.<operation>', { params })` | `api.skills.<operation>(params)` |
| `xmc.preview.graphql(…)`, `xmc.live.graphql(…)` | `api.content.graphql(…)`. Preview and Live are one Content API: the context ID says which. |
| `await experimental_createXMCClient(options)`, `await experimental_createAIClient(options)` | `createAPIServerClient(options)`, without `await`: one client for every API |
| `res.isError`, `res.data?.error`, `{ data, error }` | `try`/`catch`, with `isAPIError(error)` |
| `experimental_Sites.Site`, `Agent.FieldModel` | `Sites.Site`, `Agent.FieldModel`, from `@sitecore-marketplace-sdk/api`. The namespaces keep their names, without `experimental_`. |
| `experimental_XMC`, `SitesApi` | `APIClient`, `SitesClient` |

The server client takes `getAccessToken`, which it calls for every request; after a 401 it calls it once more with `{ forceRefresh: true }` and sends the request again. The SDK never keeps a token: your `getAccessToken` decides how long one is reused. The other options are `baseUrl` (the SDK no longer reads `EDGE_PLATFORM_PROXY_URL`), `timeout`, `retry`, `headers`, `fetch` for edge runtimes, and `debug` and `logger`.

The server client now retries, where 0.x sent each request once. After a 429, 502, 503 or 504 it sends a `GET`, `HEAD`, `OPTIONS`, `PUT` or `DELETE` up to twice more, and waits as long as `Retry-After` asks. `retry: { retries: 0 }` turns this off.

An app that uses only some APIs can import just those, and its bundle carries only them:

```ts
import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';
import { httpTransport } from '@sitecore-marketplace-sdk/api/server';

const sites = createSitesClient(httpTransport({ getAccessToken }));
```

The XM Apps API, the `xmapp` keys of 0.x, is removed. Each of its operations is in the Sites or Pages API, with the same name and the same URL. Its types are in `Sites` and `Pages`, under the same names. The parameters are the same, with two exceptions:
- `uploadSiteThumbnail` takes the image as `body: { File }`, a `Blob` or a `File`.
- `maxNumberOfPages` and `refreshThreshold` of the sitemap configuration are strings, not numbers.

| `xmc.xmapp.*` operation | 1.0 |
| --- | --- |
| `addFavoriteSite` | `api.sites.addFavoriteSite` |
| `aggregateLivePageVariants` | `api.sites.aggregateLivePageVariants` |
| `aggregatePageData` | `api.sites.aggregatePageData` |
| `copySite` | `api.sites.copySite` |
| `createCollection` | `api.sites.createCollection` |
| `createHost` | `api.sites.createHost` |
| `createLanguage` | `api.sites.createLanguage` |
| `createSite` | `api.sites.createSite` |
| `deleteCollection` | `api.sites.deleteCollection` |
| `deleteHost` | `api.sites.deleteHost` |
| `deleteLanguage` | `api.sites.deleteLanguage` |
| `deleteSite` | `api.sites.deleteSite` |
| `detachAnalyticsIdentifier` | `api.sites.detachAnalyticsIdentifier` |
| `getFavoriteSites` | `api.sites.getFavoriteSites` |
| `getLivePageState` | `api.pages.getLivePageState` |
| `getRenderingHosts` | `api.sites.getRenderingHosts` |
| `listCollections` | `api.sites.listCollections` |
| `listCollectionSites` | `api.sites.listCollectionSites` |
| `listHosts` | `api.sites.listHosts` |
| `listJobs` | `api.sites.listJobs` |
| `listLanguages` | `api.sites.listLanguages` |
| `listPageAncestors` | `api.sites.listPageAncestors` |
| `listPageChildren` | `api.sites.listPageChildren` |
| `listPageVariants` | `api.pages.listPageVariants` |
| `listSites` | `api.sites.listSites` |
| `listSiteTemplates` | `api.sites.listSiteTemplates` |
| `listSupportedLanguages` | `api.sites.listSupportedLanguages` |
| `listTrackedSites` | `api.sites.listTrackedSites` |
| `removeFavoriteSite` | `api.sites.removeFavoriteSite` |
| `renameCollection` | `api.sites.renameCollection` |
| `renameSite` | `api.sites.renameSite` |
| `retrieveCollection` | `api.sites.retrieveCollection` |
| `retrieveHost` | `api.sites.retrieveHost` |
| `retrieveJob` | `api.sites.retrieveJob` |
| `retrieveLocalizationStatistics` | `api.sites.retrieveLocalizationStatistics` |
| `retrievePageHierarchy` | `api.sites.retrievePageHierarchy` |
| `retrieveSite` | `api.sites.retrieveSite` |
| `retrieveSiteHierarchy` | `api.sites.retrieveSiteHierarchy` |
| `retrieveSitemapConfiguration` | `api.sites.retrieveSitemapConfiguration` |
| `retrieveWorkflowStatistics` | `api.sites.retrieveWorkflowStatistics` |
| `sortCollections` | `api.sites.sortCollections` |
| `sortSites` | `api.sites.sortSites` |
| `updateCollection` | `api.sites.updateCollection` |
| `updateHost` | `api.sites.updateHost` |
| `updateLanguage` | `api.sites.updateLanguage` |
| `updateSite` | `api.sites.updateSite` |
| `updateSitemapConfiguration` | `api.sites.updateSitemapConfiguration` |
| `uploadSiteThumbnail` | `api.sites.uploadSiteThumbnail` |
| `validateCollectionName` | `api.sites.validateCollectionName` |
| `validateSiteName` | `api.sites.validateSiteName` |

The codemod rewrites the imports, removes `XMC` and `AI` from `modules` (and flags an app's own module that is left), creates the API client, turns each `xmc.*` and `ai.*` key with written-out `params` into a method call (with `timeoutMs` next to the params, and only when there is a client after `client?.`), removes the `.data` that 0.x needed where the code reads it, creates the server client without `await` where it goes into a variable of its own, not exported, that the file uses only for calls of its APIs, and moves `export { … } from` with the imports. It leaves a `TODO(v1)` where the result's error is read, where nothing catches a failed call, on an `xmapp` call (with the operation that replaces it), on a call with other options, on a key that can be one of several API keys, on a server client it leaves to you (exported or used in another file, destructured, or used for more than calls of its APIs) and on the calls of it that it finds, on `export * from`, on CommonJS, which it doesn't rewrite, and on `EDGE_PLATFORM_PROXY_URL`.

## Step 5: the route APIs

Three 0.x APIs have "route" in their name and do unrelated things.

| 0.x | 1.0 |
| --- | --- |
| `events.onRouteUpdate(route)` | `client.on('host.route', ({ route }) => …)`. The Cloud Portal sends it when the user picks one of your app's top-bar items. |
| `client.query('host.route')` | Removed. No host ever answered it. |
| `await client.emitRouteEvent(path)` | `client.setRoute(path)`. It tells the host your app's current route, which the host keeps in its own URL so that a reload reopens your app there. It works at the `standalone` and `xmc:fullscreen` extension points. It returns nothing: remove the `await`. |

```ts
// React Router: keep the host URL in step with the app's route
const location = useLocation();
useEffect(() => client.setRoute(location.pathname + location.search + location.hash), [client, location]);
```

## Step 6: types

Deprecated names are removed, and the context types accept only the fields they declare. A field that is not declared, a typo included, is a compile error. In 0.x it was `any`.

| 0.x | 1.0 |
| --- | --- |
| `AllowedTouchpoints` | `AllowedExtensionPoints` |
| `ApplicationTouchpointContext`, `ApplicationTouchpointMetaContext` | `ApplicationExtensionPointContext`, `ApplicationExtensionPointMetaContext` |
| `context.resources`, `context.touchpoints` | `context.resourceAccess`, `context.extensionPoints` |
| `touchpoint.touchpointId` | `extensionPoint.extensionPointId` |
| `context.MarketplaceAppTenantId` | `context.marketplaceAppTenantId`. The old name was always `undefined`. |
| `Permissions` | `AppPermissions` |
| `HostState<'xmc:pages-contextview'>`, `XmcPagesContextViewHostState` | `PagesHostState`, or `HostState<'xmc:pages:contextpanel'>` |
| `XmcPagesContextViewTenantInfo`, `XmcPagesContextViewUserInfo` | `HostTenantInfo`, `HostUserInfo` |
| `AppType`, `XmcXmAppsHostState` | Removed. `HostState` is keyed by extension point, and no host sends `environment` and `language`. |
| `client.query('host.user')` | `(await client.query('host.state')).userInfo`, or `application.context` |
| `NavBarItem.icon: Element` | `icon: string`, the URL of the icon |
| `QueryResult`, `BaseQueryResult`, `QueryStatus`, `BaseQueryOptions`, `BaseMutationOptions`, `QueryOptions['onSuccess']` | Removed, see step 3 |
| `SubscribeOptions`, `SubscribeMap`, `SubscribeKey`, `StateQueryResult` | Removed, see step 2 |
| `ClientSDKConfig`; `new ClientSDK(config)` with `targetOrigin`, `selfOrigin` and `events` | `ClientSDKInitConfig`. `new ClientSDK(options)` takes the options of `ClientSDK.init()`: `origin` instead of `targetOrigin`, see steps 1 and 2 |
| `SDKModule` | Removed, see step 4 |
| `await client.getValue()`: `any` | A `string` |
| Client: `ApplicationMetadata`, `objectToJsonArrayBuffer`. Core: `MessageHandler`, `HandshakeResponse`, `IframeMetadata`, `BaseHostSchema`, `SecurityConfig`, `PortalSchema`, `AdditionalData` | Removed. Nothing used them. |
| `experimental_Sites`, `experimental_Skills`, … | `Sites`, `Skills`, … from `@sitecore-marketplace-sdk/api`, see step 4 |
| `ErrorCode.CONNECTION_ERROR`, `SUBSCRIPTION_ERROR`, `HOST_NOT_READY`, `CLIENT_NOT_READY` | Removed. Nothing ever raised them. |

Parts of the Pages context whose shape is not described, such as `pageInfo.fields` and `pageInfo.workflow`, are `unknown` instead of `any`: check the value before you use it.

Fields that hosts send as `null` when they are empty are typed `| null`: `iconUrl`, `state`, `marketplaceAppTenantId` and `developer` of the application context, and `route` of an extension point. `ctx.developer?.name` works as before; a check such as `ctx.state !== undefined` must also check for `null`, and a value passed on as a `string` needs `?? undefined` or a check.

The application context that hosts send also carries `deletion`, `credentials` and `csmEgressUrl`. 1.0 doesn't declare them, so reading one is a compile error. They are not part of the public context yet; if your app needs one, please open an issue.

If your app reads a field that hosts send and the types don't declare, please open an issue: declaring a field is a small change.

## Step 7: clean up

- Remove every read of `window.sitecore_marketplace__clientSdk`. The SDK no longer writes it; keep the client `init` resolves with.
- Call `client.destroy()` when your app is done with the client, for example when it unmounts. It removes every listener and rejects the requests that still wait for an answer. A destroyed client can't be used again; the next `ClientSDK.init()` creates a new one.
- `client.initialize()` is `client.connect()`. Apps that call `ClientSDK.init()` never called it.
- Code that called the private `client['_fetch']` calls `client.fetch(request)`. It takes a `Request` for a Sitecore API, sends it through the host, and resolves with the `Response` whatever its HTTP status.

## After 1.0

What later 1.x releases may change, and what waits for 2.0, is on [Versioning in 1.x](./versioning.md).

## Getting help

Every error has a `code`, a `suggestion` and a `docsUrl`. When you open an issue on the SDK repository, include the error's `code` and `action`, and `client.host`, which names the host's SDK version.
