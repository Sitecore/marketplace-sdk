[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / GetBriefTypeResponse

# Type Alias: GetBriefTypeResponse

> **GetBriefTypeResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3281](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3281)

GetBriefTypeResponse

Response model for get brief type by ID — extends BriefTypeModel with audit fields

## Properties

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3319](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3319)

Description

The description of the brief type.

***

### fields?

> `optional` **fields?**: ([`SimpleTextConfig`](SimpleTextConfig.md) \| [`RichTextConfig`](RichTextConfig.md) \| [`TimelineConfig`](TimelineConfig.md) \| [`BudgetConfig`](BudgetConfig.md) \| [`DateTimeConfig`](DateTimeConfig.md) \| [`BooleanConfig`](BooleanConfig.md))[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3325](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3325)

Fields

The list of fields that belong to this brief type, including their configurations and metadata.

***

### icon?

> `optional` **icon?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3307](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3307)

Icon

The name of the icon associated with the brief type, which is used to visually represent the brief type in the UI.

***

### iconColor?

> `optional` **iconColor?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3313](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3313)

Iconcolor

The color of the icon associated with the brief type.

***

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3287](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3287)

Id

The unique UUID of the brief type.

***

### label?

> `optional` **label?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3299](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3299)

Label

The label of the brief type, which can be localized for different languages.

#### Index Signature

\[`key`: `string`\]: `string`

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3293](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3293)

Name

The name of the brief type.
