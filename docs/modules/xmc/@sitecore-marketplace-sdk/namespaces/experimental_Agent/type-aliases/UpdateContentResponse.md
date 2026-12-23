[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / UpdateContentResponse

# Type Alias: UpdateContentResponse

> **UpdateContentResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5492](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5492)

UpdateContentResponse

## Properties

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5498](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5498)

Itemid

The unique identifier of the content item.

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5524](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5524)

Language

The language version used for the update.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5504](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5504)

Name

The name of the content item.

***

### path?

> `optional` **path?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5510](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5510)

Path

The path to the content item.

***

### updatedFields?

> `optional` **updatedFields?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5516](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5516)

Updatedfields

The fields that were updated in the content item.

#### Index Signature

\[`key`: `string`\]: `unknown`

***

### version?

> `optional` **version?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5530](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5530)

Version

The item version the update was written to. A new version is created automatically when the item is in a final workflow state, so this may differ from the version you read.
