[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceTrafficV2

# Type Alias: ExperienceTrafficV2

> **ExperienceTrafficV2** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2529](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2529)

ExperienceTrafficV2

## Properties

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2547](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2547)

Modifiedat

The timestamp when the traffic distribution was last modified.

***

### splits?

> `optional` **splits?**: [`ExperienceFlowDefinitionSplitV2`](ExperienceFlowDefinitionSplitV2.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2553](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2553)

Splits

A list of traffic splits for each personalization experience variant.

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2535](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2535)

Type

The type of traffic distribution for the flow definition (A/B/n test or personalization).

***

### weightingAlgorithm?

> `optional` **weightingAlgorithm?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2541](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2541)

Weightingalgorithm

The algorithm used for weighting traffic distribution.
