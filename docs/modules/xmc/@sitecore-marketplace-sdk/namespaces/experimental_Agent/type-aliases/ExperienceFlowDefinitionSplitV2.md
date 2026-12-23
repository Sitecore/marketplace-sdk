[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceFlowDefinitionSplitV2

# Type Alias: ExperienceFlowDefinitionSplitV2

> **ExperienceFlowDefinitionSplitV2** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2175](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2175)

ExperienceFlowDefinitionSplitV2

## Properties

### audienceName?

> `optional` **audienceName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2193](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2193)

Audiencename

The display name of the audience targeted by this split.

***

### conditionGroups?

> `optional` **conditionGroups?**: [`FlowDefinitionConditionGroupV2`](FlowDefinitionConditionGroupV2.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2199](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2199)

Conditiongroups

The list of condition groups that determine when this split is eligible.

***

### template?

> `optional` **template?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2181](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2181)

Template

A serialized JSON payload for the split template. This payload typically includes variantId.

***

### variantName?

> `optional` **variantName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2187](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2187)

Variantname

The display name of the variant used in this split.
