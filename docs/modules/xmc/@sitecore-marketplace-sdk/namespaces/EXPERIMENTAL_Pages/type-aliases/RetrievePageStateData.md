[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / RetrievePageStateData

# Type Alias: RetrievePageStateData

> **RetrievePageStateData** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:975](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L975)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:976](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L976)

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:977](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L977)

#### pageId

> **pageId**: `string`

The page identifier.

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:983](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L983)

#### environmentId?

> `optional` **environmentId?**: `string`

The identifier of the environment.

#### Language

> **Language**: `string`

The language of the page.

#### Site

> **Site**: `string`

The site name.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### Version?

> `optional` **Version?**: `number`

The version number of the page.

#### WithLayout?

> `optional` **WithLayout?**: `boolean`

Whether to include layout information.

#### WithVersions?

> `optional` **WithVersions?**: `boolean`

Whether to include page versions.

#### WithWorkflow?

> `optional` **WithWorkflow?**: `boolean`

Whether to include workflow information.

***

### url

> **url**: `"/api/v1/pages/{pageId}/state"`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1017](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1017)
