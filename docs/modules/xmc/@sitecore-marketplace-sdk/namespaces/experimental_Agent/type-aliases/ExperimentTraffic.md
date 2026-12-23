[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperimentTraffic

# Type Alias: ExperimentTraffic

> **ExperimentTraffic** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2815](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2815)

ExperimentTraffic

## Properties

### allocation?

> `optional` **allocation?**: `number`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2839](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2839)

Allocation

The total traffic allocation percentage for the A/B/n test.

***

### coupled?

> `optional` **coupled?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2845](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2845)

Coupled

Whether the traffic splits are coupled and adjusted together.

***

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2833](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2833)

Modifiedat

The timestamp when the traffic distribution was last modified.

***

### splits?

> `optional` **splits?**: [`ExperimentFlowDefinitionSplit`](ExperimentFlowDefinitionSplit.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2851](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2851)

Splits

A list of traffic splits for each A/B/n test variant.

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2821](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2821)

Type

The type of traffic distribution for the flow definition (A/B/n test or personalization).

***

### weightingAlgorithm?

> `optional` **weightingAlgorithm?**: `"USER_DEFINED"` \| `"AUTO"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2827](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2827)

Weightingalgorithm

The algorithm used for weighting traffic. Either 'USER_DEFINED' or 'AUTO'.
