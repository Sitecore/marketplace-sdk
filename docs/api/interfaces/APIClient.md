[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / APIClient

# Interface: APIClient

Defined in: [packages/api/src/clients/all.ts:15](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L15)

Every Sitecore API of the package, one property per API. The same in an app that runs in a
Sitecore host and on a server.

## Properties

### agent

> `readonly` **agent**: [`AgentClient`](../type-aliases/AgentClient.md)

Defined in: [packages/api/src/clients/all.ts:17](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L17)

The Agent API.

***

### authoring

> `readonly` **authoring**: [`AuthoringClient`](../type-aliases/AuthoringClient.md)

Defined in: [packages/api/src/clients/all.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L19)

The Authoring and Management GraphQL API.

***

### content

> `readonly` **content**: [`ContentClient`](../type-aliases/ContentClient.md)

Defined in: [packages/api/src/clients/all.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L21)

The Experience Edge Preview and Delivery GraphQL APIs. The Sitecore context ID of a call selects one.

***

### contentTransfer

> `readonly` **contentTransfer**: [`ContentTransferClient`](../type-aliases/ContentTransferClient.md)

Defined in: [packages/api/src/clients/all.ts:23](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L23)

The Content Transfer API.

***

### pages

> `readonly` **pages**: [`PagesClient`](../type-aliases/PagesClient.md)

Defined in: [packages/api/src/clients/all.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L28)

The Pages API. Not the Pages editor: that is `client.query('pages.context')` and the other
`pages.*` keys of the client SDK.

***

### search

> `readonly` **search**: [`SearchClient`](../type-aliases/SearchClient.md)

Defined in: [packages/api/src/clients/all.ts:30](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L30)

The Search API.

***

### sites

> `readonly` **sites**: [`SitesClient`](../type-aliases/SitesClient.md)

Defined in: [packages/api/src/clients/all.ts:32](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L32)

The Sites API.

***

### skills

> `readonly` **skills**: [`SkillsClient`](../type-aliases/SkillsClient.md)

Defined in: [packages/api/src/clients/all.ts:34](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/clients/all.ts#L34)

The AI skills API.
