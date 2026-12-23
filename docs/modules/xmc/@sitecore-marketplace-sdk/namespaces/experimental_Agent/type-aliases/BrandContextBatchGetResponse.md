[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BrandContextBatchGetResponse

# Type Alias: BrandContextBatchGetResponse

> **BrandContextBatchGetResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:608](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L608)

BrandContextBatchGetResponse

Response model for the batch get items endpoint - completeness counts plus one entry
per requested id, in the order requested.

## Properties

### data?

> `optional` **data?**: [`BrandContextBatchItemResponse`](BrandContextBatchItemResponse.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:632](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L632)

Data

One entry per requested ID, in the order requested. Each entry contains the fetched data for that ID, or an error if the fetch failed.

***

### failed?

> `optional` **failed?**: `number`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:626](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L626)

Failed

The number of IDs whose fetch failed.

***

### requested?

> `optional` **requested?**: `number`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:614](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L614)

Requested

The number of IDs requested.

***

### succeeded?

> `optional` **succeeded?**: `number`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:620](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L620)

Succeeded

The number of IDs whose fetch succeeded.
