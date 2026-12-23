[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / GetBrandContextResponse

# Type Alias: GetBrandContextResponse

> **GetBrandContextResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3103](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3103)

GetBrandContextResponse

Response model for the get brand context by ID endpoint - metadata + nested tree, no content.

## Properties

### brandContextId?

> `optional` **brandContextId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3109](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3109)

Brandcontextid

The unique identifier of the brand context.

***

### children?

> `optional` **children?**: ([`BrandContextFolderNode`](BrandContextFolderNode.md) \| [`BrandContextFileNode`](BrandContextFileNode.md))[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3145](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3145)

Children

The nested folder or file tree of the brand context.

***

### createdDateTime?

> `optional` **createdDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3133)

Createddatetime

Date and time the brand context was created.

***

### displayName?

> `optional` **displayName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3115](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3115)

Displayname

The display name of the brand context.

***

### runStatus?

> `optional` **runStatus?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3127](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3127)

Runstatus

The status of the most recent bootstrap run.

***

### sourceRef?

> `optional` **sourceRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3121](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3121)

Sourceref

The source URL the brand context was bootstrapped from.

***

### updatedDateTime?

> `optional` **updatedDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3139](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3139)

Updateddatetime

Date and time the brand context was last updated.
