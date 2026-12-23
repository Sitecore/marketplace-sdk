[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / GenerateBriefRequest

# Type Alias: GenerateBriefRequest

> **GenerateBriefRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3070](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3070)

GenerateBriefRequest

Request model for generating a content brief

## Properties

### brandId

> **brandId**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3082](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3082)

Brandid

The unique identifier of the brand kit. To get this ID, you can use the [List brand kits](#operation/brandkits-list_brandkits) endpoint to retrieve the list of brand kits in your organization.

***

### briefTypeId

> **briefTypeId**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3076](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3076)

Brieftypeid

The unique identifier of the brief type to use for generating a brief. To get this ID, you can use the [List brief types](#operation/brieftypes-list_brieftypes) endpoint to retrieve the list of brief types available in your organization.

***

### prompt

> **prompt**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3088](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3088)

Prompt

The prompt for brief generation. This provides AI the context or instructions for generating the brief.
