[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / PageWorkflow

# Type Alias: PageWorkflow

> **PageWorkflow** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:481](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L481)

## Properties

### canEdit?

> `optional` **canEdit?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:501](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L501)

Whether the page can be edited.
Example value: True

***

### commands?

> `optional` **commands?**: [`WorkflowCommand`](WorkflowCommand.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:514](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L514)

The list of commands available in the current workflow state.

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:491](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L491)

The display name of the workflow.
Example value: Page Workflow

***

### finalState?

> `optional` **finalState?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:496](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L496)

Whether the page is in the final workflow state.
Example value: True

***

### icon?

> `optional` **icon?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:510](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L510)

Path to the icon associated with the workflow.
Example value: Applications/32x32/document_heart.png

***

### id?

> `optional` **id?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:486](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L486)

The identifier of the workflow state.
Example value: 77ac7ce9-803a-42e3-bb05-f79fca73cbce

***

### warnings?

> `optional` **warnings?**: [`WorkflowWarning`](WorkflowWarning.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:505](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L505)

The list of warnings associated with the workflow.
