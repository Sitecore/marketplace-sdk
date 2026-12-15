---
'@sitecore-marketplace-sdk/api': major
---

New package: `@sitecore-marketplace-sdk/api` replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`.

- **One package for every Sitecore API.** The Agent, Authoring, Content, Content Transfer, Pages, Search and Sites APIs come from `xmc`, and the AI skills API from `ai`. `xmc` and `ai` get no 1.x: their 0.x releases continue from `release/0.x`.
- **One namespace of types per API.** It holds the request and response types of the API: `Agent`, `Authoring`, `Content`, `ContentTransfer`, `Pages`, `Search`, `Sites` and `Skills`.
- **No `experimental_` names.** Each API is generated once, so `experimental_Sites` and `Sites` are one namespace, `Sites`. The `XMC` and `AI` modules, the `xmc.*` and `ai.*` keys of `client.query` and `client.mutate`, and `experimental_createXMCClient` and `experimental_createAIClient` are not part of this package: the typed API client replaces them.
- **`xmapp` is removed.** The namespace was deprecated in 0.x. Use the Sites and Pages APIs.
- **Node.js 22 or later**, as for core and the client.

To move an app from `xmc` and `ai`, see [Migrating to v1, step 4](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#step-4-call-sitecore-apis-through-the-api-client).
