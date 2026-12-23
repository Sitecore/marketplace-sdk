[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / UpdatePersonalizationRequest

# Type Alias: UpdatePersonalizationRequest

> **UpdatePersonalizationRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5572](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5572)

UpdatePersonalizationRequest

## Properties

### audience\_name

> **audience\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5590](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5590)

Audience Name

The name of the audience for the personalization rule.

***

### condition\_groups

> **condition\_groups**: [`ConditionGroupInput`](ConditionGroupInput.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5596](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5596)

Condition Groups

List of condition groups with their conditions

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5578](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5578)

Language

The language code for the personalization rule, or null for default.

***

### variant\_name

> **variant\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5584](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5584)

Variant Name

The name of the personalization variant.
