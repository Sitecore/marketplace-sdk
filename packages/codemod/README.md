# @sitecore-marketplace-sdk/codemod

Rewrites the code of a Sitecore Marketplace app from SDK 0.x to SDK 1.0.

SDK 1.0 changes how an app hears from its host, how requests return their results, how it calls Sitecore APIs, and a number of names. This tool makes the changes that can be made safely by a program, and marks the rest with a comment that says what to do. It does not install packages and it does not touch anything outside the paths you give it.

## How to run it

1. Commit your work, so that you can read the changes as a diff and undo them.
2. Run the codemod **before** you upgrade the SDK packages. Some of its rules go by the 0.x types, so the 0.x packages must still be installed.

   ```sh
   npx @sitecore-marketplace-sdk/codemod v1 ./src
   ```

3. Upgrade the packages to 1.0, and replace `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai` with `@sitecore-marketplace-sdk/api`. Then build the app.
4. Search the code for `TODO(v1)` and follow each comment. The compiler points at whatever else is left.

| Option | What it does |
| --- | --- |
| `--dry` | Prints the files that would change, and writes nothing |
| `--tsconfig <file>` | The tsconfig that says how your app resolves its imports. Without it, the codemod takes `tsconfig.app.json` or `tsconfig.json` from the folder of the first path, or the nearest folder above it. |

The codemod reads `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs` and `.cjs` files. In a folder it skips `node_modules` and folders whose name starts with a dot, and, for JavaScript, build output: `dist`, `build`, `out`, `coverage`, `public` and `*.min.js`. JavaScript is read with `allowJs`, whatever the tsconfig says, and gets no TypeScript syntax. It needs Node.js 22 or later. Running it a second time changes nothing.

Run it over the whole app at once. When a rule fails on a file, the codemod leaves that file as it was, and lists it at the end of its output as not migrated, with the reason (`notMigrated` in the result of `runV1()`): migrate that file by hand. The other files are migrated as if that file were outside the run.

## What a `// TODO(v1): …` comment means

The codemod found code that uses a 0.x API and could not rewrite it without the risk of changing what the code does. The code under the comment is unchanged, and the comment says what replaces it. Remove the comment when you have made the change.

## What it rewrites

"Rewrites" means the code is changed for you. "Flags" means a `TODO(v1)` comment.

### Hearing from the host

| 0.x | 1.0 | |
| --- | --- | --- |
| `ClientSDK.init({ events: { onPageContextUpdate: f, onRouteUpdate: g } })` | `client.on('pages.context', f)` and `client.on('host.route', ({ route }) => g(route))`, after `init` | Rewrites when the options are written in the call and the client goes into a variable. Flags otherwise. |
| `client.query('pages.context', { subscribe: true, onSuccess: f, onError: e })` | `client.watch('pages.context', f, { onError: e })` | Rewrites. `result.unsubscribe` becomes the function `watch()` returns. Flags when the result is used for more than that, and when the query was awaited: `watch()` returns at once, before `f` has the current value. |
| `client.query('host.state', { subscribe: true })` | `client.query('host.state')` | Rewrites. No host sends updates for `host.state`. Flags when the call has `onSuccess` or `onError`. |
| `client.subscribe(event, { onData: f, onError })` | `client.on(event, f)` | Rewrites. An `onError` is removed and flagged: `on()` has none. |

`onPageContextUpdate` becomes `on()`, because in 0.x it got the updates only, as `on()` does. To also get the current value when the app starts, change it to `watch()`, which gives the current value first and then every update.

### Results and errors

| 0.x | 1.0 | |
| --- | --- | --- |
| `const res = await client.query(key)`, then `res.data` | The value itself | Rewrites when `.data` is all the code reads from the result |
| `const { data } = (await client?.query(key)) ?? {}` | `const data = await client?.query(key)` | Rewrites |
| `if (res.isError) { … }` right after the query, or `const { data, error } = …` with `if (error) { … }` | `try { … } catch (error) { … }` | Rewrites that shape. Flags every other use of `.error`, `.isError`, `.isLoading`, `.isSuccess`, `.status`, `.refetch`. |
| A query that nothing catches | It now throws a `CoreError` on failure | Flags |
| A query whose value goes straight to other code: `setState(await client.query(key))`, `return client.query(key)` | That code gets the data, not the result object | Flags |
| `client.query(key, { onSuccess, onError })` | Removed options | Flags |
| `client.mutate(key, { params, onSuccess: s, onError: e })` | `client.mutate(key, { params }).then(…).catch(…)` | Rewrites, with the 0.x behaviour: `s` gets the data and the data is still returned; `e` gets the error and the error is still thrown. A callback is called as 0.x called it: with `?.` when it may be missing, and without the argument when it takes none. |

### Sitecore APIs

| 0.x | 1.0 | |
| --- | --- | --- |
| `import { … } from '@sitecore-marketplace-sdk/xmc'` or `'…/ai'` | `import { … } from '@sitecore-marketplace-sdk/api'`, and `'…/api/server'` for the server client | Rewrites. `experimental_Sites` and the other namespaces lose `experimental_`. Where the file already declares the 1.0 name, as in `function Pages`, the import keeps the 0.x one: `Pages as experimental_Pages`. `export { … } from` moves the same way, under the name it exports. In a file without imports, the import goes below `'use client'` and the other directives. Flags a name the API package has no export of, such as `SitesApi` (now `SitesClient`), `experimental_XMC` (now `APIClient`) and `Xmapp`, a namespace import, and `export * from`. |
| `ClientSDK.init({ modules: [XMC, AI] })` | `ClientSDK.init({})`, then `createAPIClient(client)` | Rewrites: `XMC` and `AI` leave `modules`. Flags an app's own module, since 1.0 has no `modules` option, and `XMC` or `AI` used anywhere else. |
| `await client.query('xmc.sites.listSites', { params })` | `await api.sites.listSites(params)` | Rewrites when the options are written in the call and have only `params` and `timeoutMs`: `{ params: { query }, timeoutMs }` becomes `{ query, timeoutMs }`. `api` is created after `init` when the same function calls an API; otherwise the call becomes `createAPIClient(client).sites.listSites(params)`. Where the file has an `api` or a `createAPIClient` of its own, they are `sitecoreAPI` and `createAPIClient as createSitecoreAPIClient`. A key in a variable counts when its type is that one key, as in a `case` of a `switch` on it. Params with a string or a template that spans lines are copied as they are, indentation and all, since it is part of the value. Flags a call with other options, and a key whose type can be several API keys. |
| `await client?.query('xmc.sites.listSites', { params })`, on a client that may be missing | `client ? await createAPIClient(client).sites.listSites(params) : undefined` | Rewrites, so the value is still `undefined` without a client. `await client?.mutate(…);` on its own line becomes `if (client) await …;`. Flags it when the client is more than a name or a property, as in `ctx?.client.query(…)`, and when `.then()` is chained to the call. |
| `client.mutate('xmc.…', { params })`, `client.query('ai.skills.…', { params })` | The method of the same name | Rewrites, as above |
| `xmc.preview.…`, `xmc.live.…` | `api.content.…` | Rewrites |
| `res.data?.data` after a `query`, `res.data` after a `mutate` | `res` | Rewrites where the code reads the value: on the variable, a `{ data }` destructuring, `(await …).data` and a `.then()` callback. Flags every other read of the result, such as `.isError` and `.data.error`. |
| An API call that nothing catches, or whose result goes straight to other code | It now rejects with an `APIError` on an HTTP error status | Flags |
| `client.query('xmc.xmapp.…')` | Removed. The same operation is on `api.sites` or `api.pages`. | Flags, with the operation that replaces it |
| `await experimental_createXMCClient(options)`, `await experimental_createAIClient(options)` | `createAPIServerClient(options)`, without `await` | Rewrites where the client goes into a variable of its own, `const xmc = await …`, that is not exported and that the file uses for nothing but calls such as `xmc.sites.listSites(…)`. Elsewhere it leaves the client to you: it flags it, with the calls of it that it finds, and rewrites none of them. That is a client that is exported or used in another file, `const { sites } = await …`, a `.then()` on it, `const { sites } = xmc`, `xmc` passed to a function or returned, and a call with type arguments, such as `listSites<false>(…)`, which 1.0 does not take. |
| `const { data } = await xmc.sites.listSites(…)` on the server client | `const data = await api.sites.listSites(…)` | Rewrites, with the same rules as the browser calls one `.data` down, with the factory call in the same file. Flags, and leaves as it is, a call of a client created in another file or by a factory call it leaves, or known only by its type: rewrite it once the code that creates the client is migrated. Flags `error` and the other fields of the result. |
| `EDGE_PLATFORM_PROXY_URL` | The `baseUrl` option of `createAPIServerClient()` | Flags |
| The above in CommonJS: a `.cjs` file, or one with `require()` or `module.exports` and no `import` or `export` | The same, with `require()` | Flags each `require()` of xmc or ai and each API call, and rewrites none of them |

### Routes and removed queries

| 0.x | 1.0 | |
| --- | --- | --- |
| `await client.emitRouteEvent(path)` | `client.setRoute(path)`, synchronous | Rewrites. Flags a `.then()` or `.catch()` on it. |
| `client.query('host.route')` | Removed: no host ever answered it | Flags |
| `client.query('host.user')` | Removed: use `host.state` or `application.context` | Flags |

### Names

| 0.x | 1.0 | |
| --- | --- | --- |
| `AllowedTouchpoints`, `ApplicationTouchpointContext`, `ApplicationTouchpointMetaContext` | `AllowedExtensionPoints`, `ApplicationExtensionPointContext`, `ApplicationExtensionPointMetaContext` | Rewrites |
| `Permissions` | `AppPermissions` | Rewrites |
| `ctx.resources`, `ctx.touchpoints`, `ctx.MarketplaceAppTenantId`, `point.touchpointId` | `ctx.resourceAccess`, `ctx.extensionPoints`, `ctx.marketplaceAppTenantId`, `point.extensionPointId` | Rewrites where the object has the SDK's type. A field of the same name on an object of your own is left alone. |
| `XmcPagesContextViewHostState`, `XmcPagesContextViewTenantInfo`, `XmcPagesContextViewUserInfo`, `HostState<'xmc:pages-contextview'>` | `PagesHostState`, `HostTenantInfo`, `HostUserInfo`, `PagesHostState` | Rewrites |
| `HostState<'portal'>`, `HostState<'xmc:xmapps'>`, `AppType`, `XmcXmAppsHostState` | Removed | Flags |
| `QueryResult`, `QueryStatus`, `SubscribeOptions`, `SubscribeMap`, `SubscribeKey`, `ClientSDKConfig`, `ApplicationMetadata`, `objectToJsonArrayBuffer` and the other removed exports | Removed | Flags the import |
| `ErrorCode.CONNECTION_ERROR`, `SUBSCRIPTION_ERROR`, `HOST_NOT_READY`, `CLIENT_NOT_READY` | Removed: nothing ever raised them | Flags |

Only names imported from `@sitecore-marketplace-sdk/client` and `@sitecore-marketplace-sdk/core` are renamed. A type of your own that is called `Permissions` stays as it is.

### What it can find but not fix

| 0.x | 1.0 | |
| --- | --- | --- |
| `window.sitecore_marketplace__clientSdk` | No longer set. Keep the `ClientSDK` instance yourself. | Flags |
| A top-bar `icon` in `navbarItems` that is not a string | An icon URL or name | Flags |
| Code that compares `error.message` with `'Request timed out'` or `'… method is not implemented'` | Compare `error.code` | Flags |

## What it leaves alone

- Everything that is new in 1.0 and needs no change in your code: the optional `target` and `origin` of `ClientSDK.init()`, `client.fetch()`, `client.host`, `client.supports()`.
- `package.json`. Install `@sitecore-marketplace-sdk/api` and remove `xmc` and `ai` yourself.
- Calls on an object that is not the client. `client.query(…)` counts when `client` has the type `ClientSDK`; when it has no type, such as `any`, it counts only with one of the SDK's own keys as its first argument.
- A result that your code only passes on as a whole, as in `const res = await client.query(key); setState(res)`. In 0.x `setState` got the result object, in 1.0 it gets the data. The codemod can't tell this from migrated code, because it is also what its own rewrite of `res.data` leaves. The compiler finds it when `setState` names the 0.x result type; when it takes `any`, check it by hand.
- Formatting. The codemod keeps your code as it is around what it changes. Run your formatter afterwards.

## Using it from a script

```ts
import { runV1 } from '@sitecore-marketplace-sdk/codemod';

const { changed } = runV1({ paths: ['./src'], dry: true });
for (const file of changed) console.log(file.path, file.todos);
```
