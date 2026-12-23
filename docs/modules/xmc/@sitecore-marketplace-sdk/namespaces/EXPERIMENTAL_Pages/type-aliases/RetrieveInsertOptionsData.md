[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / RetrieveInsertOptionsData

# Type Alias: RetrieveInsertOptionsData

> **RetrieveInsertOptionsData** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1103](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1103)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1104](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1104)

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1105)

#### pageId

> **pageId**: `string`

The page identifier.

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1111](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1111)

#### environmentId?

> `optional` **environmentId?**: `string`

The identifier of the environment.

#### insertOptionKind

> **insertOptionKind**: `string`

The type of object to retrieve (Page or Folder).

#### language

> **language**: `string`

The page language.

#### site

> **site**: `string`

The site identifier.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/pages/{pageId}/insertoptions"`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:1133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L1133)
