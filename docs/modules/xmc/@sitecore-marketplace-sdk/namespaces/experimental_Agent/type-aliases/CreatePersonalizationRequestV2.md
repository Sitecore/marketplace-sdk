[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreatePersonalizationRequestV2

# Type Alias: CreatePersonalizationRequestV2

> **CreatePersonalizationRequestV2** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1902](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1902)

CreatePersonalizationRequestV2

## Properties

### audience\_name

> **audience\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1926](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1926)

Audience Name

The name of the audience for the personalization rule.

***

### condition\_groups

> **condition\_groups**: [`ConditionGroupInput`](ConditionGroupInput.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1932](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1932)

Condition Groups

List of condition groups with their conditions

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1914](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1914)

Language

The language code for the personalization rule, or null for default.

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1908](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1908)

Name

The name of the personalization rule.

***

### variant\_name

> **variant\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1920](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1920)

Variant Name

The name of the personalization variant.
