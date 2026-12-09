---
'@sitecore-marketplace-sdk/api': major
---

The typed API client: one way to call Sitecore APIs, the same in the browser and on a server.

- **`createAPIClient(client)`** creates the API client of an app that runs in a Sitecore host, from its `ClientSDK`. The requests go through the host, which adds the access token of the signed-in user, as the `xmc.*` and `ai.*` keys did in 0.x. It needs `@sitecore-marketplace-sdk/client` 1.0 or later, which has the `fetch()` the requests are sent with, and says so when it is given an older client.
- **`createAPIServerClient({ getAccessToken })`**, from `@sitecore-marketplace-sdk/api/server`, creates the same client for a server. It replaces `experimental_createXMCClient` and `experimental_createAIClient`, and returns the client itself, not a promise. `getAccessToken` is called for every request, and the SDK keeps no token.
- **One method per operation**: `api.sites.listSites({ query })`, `api.skills.generateBrandReview({ body })`. They replace `client.query('xmc.sites.listSites', { params: { query } })` and `client.mutate('ai.skills.generateBrandReview', { params: { body } })`: there is no `modules` option and no choice between `query` and `mutate` any more. The APIs are `agent`, `authoring`, `content`, `contentTransfer`, `pages`, `search`, `sites` and `skills`; `content` replaces both `preview` and `live`.
- **Transports.** `hostTransport(client)` and `httpTransport(options)` are what the two factories use. A client of one API takes either.
- **A call resolves with the data.** `const sites = await api.sites.listSites()` is the list of sites. In 0.x it was `res.data.data` in the browser and `{ data, error }` on a server.
- **An HTTP error status rejects with an `APIError`**, in the browser and on a server. It has the `status`, the `operation` (`'sites.listSites'`), the `body` the API answered, the `requestId` when the API sent one, a `suggestion`, `retryable` (`true` for 429, 502, 503 and 504) and the `response`. In 0.x an HTTP error came back as a value: `res.data.error` with `isSuccess: true` in the browser, `error` on a server. `APIError` extends `CoreError`, with the new code `API_ERROR`. `isAPIError(error)` recognises one, also when a second copy of the package created it.
- **A call that gets no answer in time rejects with a `CoreError` with the code `TIMEOUT`** that names the operation: `Request "sites.listSites" timed out after 30000 ms`. On a server it was a `DOMException`. A request that cannot be sent rejects with `EXECUTION_ERROR`, and a failing `getAccessToken` with `TOKEN_ERROR`.
- **`raw: true`** on a call resolves with `{ data, response }`, for the headers and the status of the response.
