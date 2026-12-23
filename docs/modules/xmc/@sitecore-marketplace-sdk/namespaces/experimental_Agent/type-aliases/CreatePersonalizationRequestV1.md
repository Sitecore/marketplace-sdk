[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreatePersonalizationRequestV1

# Type Alias: CreatePersonalizationRequestV1

> **CreatePersonalizationRequestV1** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1859](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1859)

CreatePersonalizationRequestV1

## Properties

### audience\_name

> **audience\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1883](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1883)

Audience Name

The name of the audience for the personalization rule.

***

### condition\_params

> **condition\_params**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1895](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1895)

Condition Params

A key-value map of parameters for the condition template.

#### Index Signature

\[`key`: `string`\]: `unknown`

***

### condition\_template\_id

> **condition\_template\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1889](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1889)

Condition Template Id

The unique identifier of the condition template to apply.

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1871](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1871)

Language

The language code for the personalization rule, or null for default.

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1865](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1865)

Name

The name of the personalization rule.

***

### variant\_name

> **variant\_name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1877](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1877)

Variant Name

The name of the personalization variant.
