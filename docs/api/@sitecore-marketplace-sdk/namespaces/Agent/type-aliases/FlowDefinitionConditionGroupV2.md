[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [Agent](../README.md) / FlowDefinitionConditionGroupV2

# Type Alias: FlowDefinitionConditionGroupV2

> **FlowDefinitionConditionGroupV2** = `object`

Defined in: [packages/api/src/agent/types.gen.ts:2971](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L2971)

FlowDefinitionConditionGroupV2

## Properties

### conditions?

> `optional` **conditions?**: [`FlowDefinitionCondition`](FlowDefinitionCondition.md)[]

Defined in: [packages/api/src/agent/types.gen.ts:2983](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L2983)

Conditions

A list of conditions in this condition group.

***

### unionType?

> `optional` **unionType?**: `"AND"` \| `"OR"` \| `null`

Defined in: [packages/api/src/agent/types.gen.ts:2977](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L2977)

Uniontype

Union type for combining conditions. Either AND or OR. First group should not have a unionType.
