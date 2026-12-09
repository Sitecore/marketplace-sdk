---
'@sitecore-marketplace-sdk/api': major
---

New package: `@sitecore-marketplace-sdk/api` replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`.

- **One package for every Sitecore API.** The Agent, Authoring, Content, Content Transfer, Pages, Search and Sites APIs come from `xmc`, and the AI skills API from `ai`. `xmc` and `ai` get no 1.x: their 0.x releases continue from `release/0.x`.
- **This preview exports the types.** One namespace per API holds its request and response types: `Agent`, `Authoring`, `Content`, `ContentTransfer`, `Pages`, `Search`, `Sites` and `Skills`. The client that calls the APIs, in the browser and on a server, follows in a later preview. Until then, keep using `xmc` and `ai` 0.x to make calls.
- **No `experimental_` names.** Each API is generated once, so `experimental_Sites` and `Sites` are one namespace, `Sites`. The `XMC` and `AI` modules, the `xmc.*` and `ai.*` keys of `client.query` and `client.mutate`, and `experimental_createXMCClient` and `experimental_createAIClient` are not part of this package.
- **`xmapp` is removed.** The namespace was deprecated in 0.x. Use the Sites and Pages APIs.
- **Node.js 22 or later**, as for core and the client.
