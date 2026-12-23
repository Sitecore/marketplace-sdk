[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BrandContextBatchItemResponse

# Type Alias: BrandContextBatchItemResponse

> **BrandContextBatchItemResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:639](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L639)

BrandContextBatchItemResponse

Model for a single item in a batch content fetch for brand context items. No children, this is a batch lookup by ID, not a tree traversal. Fields other than `brandContextItemId`, `fetchStatus`, or `fetchStatusMessage` are absent when the fetch itself failed.

## Properties

### brandContextItemId?

> `optional` **brandContextItemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:645](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L645)

Brandcontextitemid

The unique identifier of the brand context item, which can be a folder or a file.

***

### content?

> `optional` **content?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:663](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L663)

Content

The Markdown content of the brand context file. Null for folders, or when `fetchStatus` is `failed`.

***

### contentLength?

> `optional` **contentLength?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:669](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L669)

Contentlength

The character count of the brand context file's content. Only present when content was fetched.

***

### createdDateTime?

> `optional` **createdDateTime?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:685](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L685)

Createddatetime

Date and time the brand context item was created.

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:651](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L651)

Displayname

The display name of the folder or file.

***

### fetchStatus?

> `optional` **fetchStatus?**: [`FetchStatus`](FetchStatus.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:673](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L673)

Whether this brand context item's fetch succeeded. Failed only on a genuine failure - a folder fetched successfully is 'succeeded' with content: null.

***

### fetchStatusMessage?

> `optional` **fetchStatusMessage?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:679](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L679)

Fetchstatusmessage

The upstream error message for a failed fetch. Null when `fetchStatus` is `succeeded`.

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:657](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L657)

Type

The type of the brand context item. One of 'folder' or 'file'.

***

### updatedDateTime?

> `optional` **updatedDateTime?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:691](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L691)

Updateddatetime

Date and time the brand context item was last updated.
