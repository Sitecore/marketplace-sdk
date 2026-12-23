[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [ContentTransfer](../README.md) / GetBlobStateResponses

# Type Alias: GetBlobStateResponses

> **GetBlobStateResponses** = `object`

Defined in: [packages/api/src/content-transfer/types.gen.ts:360](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L360)

## Properties

### 200

> **200**: `object`

Defined in: [packages/api/src/content-transfer/types.gen.ts:364](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L364)

File status successfully retrieved.

#### details?

> `optional` **details?**: `object`

Additional details about the file status.

##### Index Signature

\[`key`: `string`\]: `unknown`

#### status?

> `optional` **status?**: `string`

The status of the file (e.g., `OK`, `NotFound`, `Error`).
