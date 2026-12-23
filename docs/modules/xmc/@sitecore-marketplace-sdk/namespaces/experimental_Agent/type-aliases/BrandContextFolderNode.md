[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BrandContextFolderNode

# Type Alias: BrandContextFolderNode

> **BrandContextFolderNode** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:735](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L735)

BrandContextFolderNode

Model for a folder in a brand context's nested tree index. Can contain nested folders and files, but no content.

## Properties

### brandContextItemId?

> `optional` **brandContextItemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:741](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L741)

Brandcontextitemid

The unique identifier of the brand context item, which can be a folder or a file.

***

### children?

> `optional` **children?**: (`BrandContextFolderNode` \| [`BrandContextFileNode`](BrandContextFileNode.md))[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:771](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L771)

Children

Nested folders or files. Always present, empty if this folder has no descendants.

***

### createdDateTime?

> `optional` **createdDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:759](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L759)

Createddatetime

Date and time the brand context item was created.

***

### displayName?

> `optional` **displayName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:747](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L747)

Displayname

The display name of the folder or file.

***

### type?

> `optional` **type?**: `"folder"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:753](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L753)

Type

Always 'folder' for this node type.

***

### updatedDateTime?

> `optional` **updatedDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:765](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L765)

Updateddatetime

Date and time the brand context item was last updated.
