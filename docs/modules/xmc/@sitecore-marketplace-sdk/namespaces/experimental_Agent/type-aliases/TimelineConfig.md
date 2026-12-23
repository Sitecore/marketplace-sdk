[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / TimelineConfig

# Type Alias: TimelineConfig

> **TimelineConfig** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5087](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5087)

TimelineConfig

## Properties

### aiEditable?

> `optional` **aiEditable?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5127](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5127)

Aieditable

Whether the field is editable by AI.

***

### aiIntent?

> `optional` **aiIntent?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5133)

Aiintent

The AI intent associated with the field.

***

### calculation?

> `optional` **calculation?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5137](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5137)

The timeline calculation constraint. Either `Flexible`, `Backward` or `Forward`.

***

### helpText?

> `optional` **helpText?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5113](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5113)

Helptext

The text providing help or guidance for the field, which can be localized for different languages.

#### Index Signature

\[`key`: `string`\]: `string`

***

### label?

> `optional` **label?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5105)

Label

The display label of the field, which can be localized for different languages.

#### Index Signature

\[`key`: `string`\]: `string`

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5099](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5099)

Name

The name of the field. Must be alphanumeric with no spaces or special characters.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5121](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5121)

Required

Whether the field is required.

***

### skipHolidays?

> `optional` **skipHolidays?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5143](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5143)

Skipholidays

Whether to skip holidays in timeline calculations.

***

### skipWeekend?

> `optional` **skipWeekend?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5149](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5149)

Skipweekend

Whether to skip weekends in timeline calculations.

***

### timezone?

> `optional` **timezone?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5155](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5155)

Timezone

The timezone to use for timeline calculations.

***

### type?

> `optional` **type?**: `"Timeline"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5093](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5093)

Type

The type of field in the brief type.
