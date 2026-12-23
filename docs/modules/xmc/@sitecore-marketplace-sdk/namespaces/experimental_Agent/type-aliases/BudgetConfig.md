[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BudgetConfig

# Type Alias: BudgetConfig

> **BudgetConfig** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:879](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L879)

BudgetConfig

## Properties

### aiEditable?

> `optional` **aiEditable?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:919](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L919)

Aieditable

Whether the field is editable by AI.

***

### aiIntent?

> `optional` **aiIntent?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:925](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L925)

Aiintent

The AI intent associated with the field.

***

### currencies?

> `optional` **currencies?**: `string`[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:931](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L931)

Currencies

A list of allowed currencies for the budget field, specified as ISO currency codes.

***

### helpText?

> `optional` **helpText?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:905](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L905)

Helptext

The text providing help or guidance for the field, which can be localized for different languages.

#### Index Signature

\[`key`: `string`\]: `string`

***

### label?

> `optional` **label?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:897](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L897)

Label

The display label of the field, which can be localized for different languages.

#### Index Signature

\[`key`: `string`\]: `string`

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:891](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L891)

Name

The name of the field. Must be alphanumeric with no spaces or special characters.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:913](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L913)

Required

Whether the field is required.

***

### type?

> `optional` **type?**: `"Budget"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:885](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L885)

Type

The type of field in the brief type.
