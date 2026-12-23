[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ChildContentItemResponse

# Type Alias: ChildContentItemResponse

> **ChildContentItemResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:972](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L972)

ChildContentItemResponse

## Properties

### created\_at?

> `optional` **created\_at?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1018](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1018)

Created At

The timestamp when the content item was created.

***

### fields?

> `optional` **fields?**: \{\[`key`: `string`\]: `unknown`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1010](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1010)

Fields

A key-value map of field names and their values for the content item.

***

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:978](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L978)

Itemid

The unique identifier of the content item.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:984](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L984)

Name

The name of the content item.

***

### path?

> `optional` **path?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:990](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L990)

Path

The path of the content item in the content tree.

***

### template?

> `optional` **template?**: [`ModelsContentTemplateModel`](ModelsContentTemplateModel.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1004](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1004)

The template used by the content item.

***

### updated\_at?

> `optional` **updated\_at?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1024](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1024)

Updated At

The timestamp when the content item was updated.

***

### version?

> `optional` **version?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1000](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1000)

Version

The version number of the content item, or null if not applicable.

***

### workflow?

> `optional` **workflow?**: [`WorkflowModel`](WorkflowModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:994](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L994)

The workflow information of the content item, or null if not in a workflow.
