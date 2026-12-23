[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / SetupVariantRequest

# Type Alias: SetupVariantRequest

> **SetupVariantRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4597](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4597)

SetupVariantRequest

## Properties

### component\_id

> **component\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4609](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4609)

Component Id

The unique identifier of the component to set up as a variant.

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4619](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4619)

Language

The language code for the variant setup.

***

### page\_id

> **page\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4603](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4603)

Page Id

The unique identifier of the page containing the component.

***

### page\_version?

> `optional` **page\_version?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4625](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4625)

Page Version

The version of the page to use, or null for the latest version.

***

### swapped\_component?

> `optional` **swapped\_component?**: [`SwappedComponentModel`](SwappedComponentModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4629](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4629)

The replacement component details when the variant strategy is SWAP, or null otherwise.

***

### variant\_strategy

> **variant\_strategy**: [`VariantStrategy`](VariantStrategy.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4613](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4613)

The strategy for the variant. Either HIDE, SWAP, or COPY.
