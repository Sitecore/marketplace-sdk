[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceTrafficV1

# Type Alias: ExperienceTrafficV1

> **ExperienceTrafficV1** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2500](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2500)

ExperienceTrafficV1

## Properties

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2518](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2518)

Modifiedat

The timestamp when the traffic distribution was last modified.

***

### splits?

> `optional` **splits?**: [`ExperienceFlowDefinitionSplitV1`](ExperienceFlowDefinitionSplitV1.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2524](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2524)

Splits

A list of traffic splits for each personalization experience variant (A/B/n test or personalization).

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2506](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2506)

Type

The type of traffic distribution for the flow definition (A/B/n test or personalization).

***

### weightingAlgorithm?

> `optional` **weightingAlgorithm?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2512](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2512)

Weightingalgorithm

The algorithm used for weighting traffic distribution (A/B/n test or personalization).
