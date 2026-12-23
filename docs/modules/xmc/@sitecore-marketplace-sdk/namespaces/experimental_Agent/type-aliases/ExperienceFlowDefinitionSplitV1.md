[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceFlowDefinitionSplitV1

# Type Alias: ExperienceFlowDefinitionSplitV1

> **ExperienceFlowDefinitionSplitV1** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2146](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2146)

ExperienceFlowDefinitionSplitV1

## Properties

### audienceName?

> `optional` **audienceName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2164](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2164)

Audiencename

The display name of the audience targeted by this split.

***

### conditionGroups?

> `optional` **conditionGroups?**: [`FlowDefinitionConditionGroupV1`](FlowDefinitionConditionGroupV1.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2170)

Conditiongroups

The list of condition groups that determine when this split is eligible.

***

### template?

> `optional` **template?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2152](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2152)

Template

A serialized JSON payload for the split template. This payload typically includes variantId.

***

### variantName?

> `optional` **variantName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2158](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2158)

Variantname

The display name of the variant used in this split.
