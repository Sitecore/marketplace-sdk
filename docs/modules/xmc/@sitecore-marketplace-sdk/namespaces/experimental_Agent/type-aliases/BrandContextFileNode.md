[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BrandContextFileNode

# Type Alias: BrandContextFileNode

> **BrandContextFileNode** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:698](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L698)

BrandContextFileNode

Model for a file in a brand context's nested tree index. No children field at all - files never have descendants. No content either.

## Properties

### brandContextItemId?

> `optional` **brandContextItemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:704](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L704)

Brandcontextitemid

The unique identifier of the brand context item, which can be a folder or a file.

***

### createdDateTime?

> `optional` **createdDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:722](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L722)

Createddatetime

Date and time the brand context file was created.

***

### displayName?

> `optional` **displayName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:710](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L710)

Displayname

The display name of the folder or file.

***

### type?

> `optional` **type?**: `"file"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:716](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L716)

Type

Always 'file' for this node type.

***

### updatedDateTime?

> `optional` **updatedDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:728](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L728)

Updateddatetime

Date and time the brand context file was last updated.
