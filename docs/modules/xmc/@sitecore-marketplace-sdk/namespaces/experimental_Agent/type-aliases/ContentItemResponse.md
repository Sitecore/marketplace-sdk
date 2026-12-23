[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ContentItemResponse

# Type Alias: ContentItemResponse

> **ContentItemResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1439](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1439)

ContentItemResponse

## Properties

### children?

> `optional` **children?**: \{\[`key`: `string`\]: [`ChildContentItemResponse`](ChildContentItemResponse.md)[]; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1495](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1495)

Children

***

### created\_at?

> `optional` **created\_at?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1485](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1485)

Created At

The timestamp when the content item was created.

***

### fields?

> `optional` **fields?**: \{\[`key`: `string`\]: `unknown`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1477](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1477)

Fields

A key-value map of field names and their values for the content item.

***

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1445](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1445)

Itemid

The unique identifier of the content item.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1451](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1451)

Name

The name of the content item.

***

### path?

> `optional` **path?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1457](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1457)

Path

The path of the content item in the content tree.

***

### template?

> `optional` **template?**: [`ModelsContentTemplateModel`](ModelsContentTemplateModel.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1471](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1471)

The template used by the content item.

***

### updated\_at?

> `optional` **updated\_at?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1491](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1491)

Updated At

The timestamp when the content item was updated.

***

### version?

> `optional` **version?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1467](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1467)

Version

The version number of the content item, or null if not applicable.

***

### workflow?

> `optional` **workflow?**: [`WorkflowModel`](WorkflowModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1461](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1461)

The workflow information of the content item, or null if not in a workflow.
