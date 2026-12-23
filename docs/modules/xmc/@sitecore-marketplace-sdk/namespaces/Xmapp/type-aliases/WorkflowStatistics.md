[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / WorkflowStatistics

# Type Alias: WorkflowStatistics

> **WorkflowStatistics** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1394](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1394)

Represents the workflow statistics.

## Properties

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1399](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1399)

The name of the workflow.
Example value: Sample Workflow

***

### states?

> `optional` **states?**: [`WorkflowStateStatistics`](WorkflowStateStatistics.md)[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1403](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1403)

A collection of states defined for the workflow, and the number of pages in each state.
