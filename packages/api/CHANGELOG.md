# @sitecore-marketplace-sdk/api

## 1.0.0-next.0

### Major Changes

- f56bb3b: The typed API client: one way to call Sitecore APIs, the same in the browser and on a server.

  - **`createAPIClient(client)`** creates the API client of an app that runs in a Sitecore host, from its `ClientSDK`. The requests go through the host, which adds the access token of the signed-in user, as the `xmc.*` and `ai.*` keys did in 0.x. It needs `@sitecore-marketplace-sdk/client` 1.0 or later, which has the `fetch()` the requests are sent with, and says so when it is given an older client.
  - **`createAPIServerClient({ getAccessToken })`**, from `@sitecore-marketplace-sdk/api/server`, creates the same client for a server. It replaces `experimental_createXMCClient` and `experimental_createAIClient`, and returns the client itself, not a promise. `getAccessToken` is called for every request, and the SDK keeps no token; after a 401 it is called with `{ forceRefresh: true }` and the request goes once more. It also takes `baseUrl` (the Edge Platform URL is no longer read from `EDGE_PLATFORM_PROXY_URL`), `timeout`, `retry` (by default a GET, HEAD, OPTIONS, PUT or DELETE goes twice more after 429, 502, 503 or 504, honouring `Retry-After`), `headers` (they replace the SDK's headers of the same name, except the auth headers), `debug`, `logger` and `fetch`. It runs in Node.js and in edge runtimes.
  - **One method per operation**: `api.sites.listSites({ query })`, `api.skills.generateBrandReview({ body })`. They replace `client.query('xmc.sites.listSites', { params: { query } })` and `client.mutate('ai.skills.generateBrandReview', { params: { body } })`: there is no `modules` option and no choice between `query` and `mutate` any more. The APIs are `agent`, `authoring`, `content`, `contentTransfer`, `pages`, `search`, `sites` and `skills`; `content` replaces both `preview` and `live`.
  - **Transports.** `hostTransport(client)` and `httpTransport(options)` are what the two factories use. A client of one API takes either.
  - **One entry point per API**: `@sitecore-marketplace-sdk/api/sites` exports `createSitesClient` and the Sites types, and so on for `agent`, `authoring`, `content`, `content-transfer`, `pages`, `search` and `skills`. `createSitesClient(hostTransport(client))` in the browser and `createSitesClient(httpTransport({ getAccessToken }))` on a server bring only that API into a bundle. The package declares no side effects, and the server client is at `@sitecore-marketplace-sdk/api/server`. A server route that lists sites with `createSitesClient(httpTransport(...))` adds 25.9 kB minified (6.7 kB with brotli) to its bundle, core included, where the 0.x server client brought every API (56 KB).
  - **A call resolves with the data.** `const sites = await api.sites.listSites()` is the list of sites. In 0.x it was `res.data.data` in the browser and `{ data, error }` on a server.
  - **An HTTP error status rejects with an `APIError`**, in the browser and on a server. It has the `status`, the `operation` (`'sites.listSites'`), the `body` the API answered, the `requestId` when the API sent one, a `suggestion`, `retryable` (`true` for 429, 502, 503 and 504) and the `response`. In 0.x an HTTP error came back as a value: `res.data.error` with `isSuccess: true` in the browser, `error` on a server. `APIError` extends `CoreError`, with the new code `API_ERROR`. `isAPIError(error)` recognises one, also when a second copy of the package created it.
  - **A call that gets no answer in time rejects with a `CoreError` with the code `TIMEOUT`** that names the operation: `Request "sites.listSites" timed out after 30000 ms`. On a server it was a `DOMException`. A request that cannot be sent rejects with `EXECUTION_ERROR`, and a failing `getAccessToken` with `TOKEN_ERROR`.
  - **`raw: true`** on a call resolves with `{ data, response }`, for the headers and the status of the response.

  To move calls of `xmc.*` and `ai.*` keys and of the 0.x server clients, see [Migrating to v1, step 4](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#step-4-call-sitecore-apis-through-the-api-client).

- 29109b4: New package: `@sitecore-marketplace-sdk/api` replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`.

  - **One package for every Sitecore API.** The Agent, Authoring, Content, Content Transfer, Pages, Search and Sites APIs come from `xmc`, and the AI skills API from `ai`. `xmc` and `ai` get no 1.x: their 0.x releases continue from `release/0.x`.
  - **One namespace of types per API.** It holds the request and response types of the API: `Agent`, `Authoring`, `Content`, `ContentTransfer`, `Pages`, `Search`, `Sites` and `Skills`.
  - **No `experimental_` names.** Each API is generated once, so `experimental_Sites` and `Sites` are one namespace, `Sites`. The `XMC` and `AI` modules, the `xmc.*` and `ai.*` keys of `client.query` and `client.mutate`, and `experimental_createXMCClient` and `experimental_createAIClient` are not part of this package: the typed API client replaces them.
  - **`xmapp` is removed.** The namespace was deprecated in 0.x. Use the Sites and Pages APIs.
  - **Node.js 22 or later**, as for core and the client.

  To move an app from `xmc` and `ai`, see [Migrating to v1, step 4](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#step-4-call-sitecore-apis-through-the-api-client).

### Patch Changes

- Updated dependencies [f56bb3b]
- Updated dependencies [1bbfc09]
- Updated dependencies [079b3b1]
- Updated dependencies [12085bf]
  - @sitecore-marketplace-sdk/core@1.0.0-next.0
