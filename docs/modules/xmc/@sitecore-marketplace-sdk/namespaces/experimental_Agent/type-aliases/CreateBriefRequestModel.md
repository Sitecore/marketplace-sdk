[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreateBriefRequestModel

# Type Alias: CreateBriefRequestModel

> **CreateBriefRequestModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1504](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1504)

CreateBriefRequestModel

Request model for creating a new brief

## Properties

### briefTypeId

> **briefTypeId**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1522](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1522)

Brieftypeid

The unique identifier of the brief type to use for generating a brief. To get this ID, you can use the [List brief types](#operation/brieftypes-list_brieftypes) endpoint to retrieve the list of brief types available in your organization.

***

### fields?

> `optional` **fields?**: \{\[`key`: `string`\]: `object` & [`SimpleTextFieldValue`](SimpleTextFieldValue.md) \| `object` & [`RichTextFieldValue`](RichTextFieldValue.md) \| `object` & [`DateTimeFieldValue`](DateTimeFieldValue.md) \| `object` & [`BudgetFieldValue`](BudgetFieldValue.md) \| `object` & [`BooleanFieldValue`](BooleanFieldValue.md) \| `object` & [`TimelineFieldValue`](TimelineFieldValue.md); \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1528](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1528)

Fields

Dictionary of field names to their values.

***

### locale

> **locale**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1516](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1516)

Locale

The locale code associated with the brief, in the format xx-XX.

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1510](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1510)

Name

The name of the brief.
