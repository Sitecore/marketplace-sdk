---
'@sitecore-marketplace-sdk/api': major
---

The typed API client: one way to call Sitecore APIs, the same in the browser and on a server.

- **`createAPIClient(client)`** creates the API client of an app that runs in a Sitecore host, from its `ClientSDK`. The requests go through the host, which adds the access token of the signed-in user, as the `xmc.*` and `ai.*` keys did in 0.x. It needs `@sitecore-marketplace-sdk/client` 1.0 or later, which has the `fetch()` the requests are sent with, and says so when it is given an older client.
- **`createAPIServerClient({ getAccessToken })`**, from `@sitecore-marketplace-sdk/api/server`, creates the same client for a server. It replaces `experimental_createXMCClient` and `experimental_createAIClient`, and returns the client itself, not a promise. `getAccessToken` is called for every request, and the SDK keeps no token.
- **One method per operation**: `api.sites.listSites({ query })`, `api.skills.generateBrandReview({ body })`. They replace `client.query('xmc.sites.listSites', { params: { query } })` and `client.mutate('ai.skills.generateBrandReview', { params: { body } })`: there is no `modules` option and no choice between `query` and `mutate` any more. The APIs are `agent`, `authoring`, `content`, `contentTransfer`, `pages`, `search`, `sites` and `skills`; `content` replaces both `preview` and `live`.
- **Transports.** `hostTransport(client)` and `httpTransport(options)` are what the two factories use. A client of one API takes either.
