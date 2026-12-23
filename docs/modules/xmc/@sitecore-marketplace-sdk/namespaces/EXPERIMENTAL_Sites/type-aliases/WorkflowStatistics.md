[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / WorkflowStatistics

# Type Alias: WorkflowStatistics

> **WorkflowStatistics** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1602](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1602)

Represents the workflow statistics.

## Properties

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1607](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1607)

The name of the workflow.
Example value: Sample Workflow

***

### states?

> `optional` **states?**: [`WorkflowStateStatistics`](WorkflowStateStatistics.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1611](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1611)

A collection of states defined for the workflow, and the number of pages in each state.
