[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_ContentTransfer](../README.md) / GetChunkData

# Type Alias: GetChunkData

> **GetChunkData** = `object`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:116](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L116)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:117](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L117)

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:118](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L118)

#### chunkId

> **chunkId**: `number`

Id of the chunk.

#### chunksetId

> **chunksetId**: `string`

ID of the chunk set.

#### transferId

> **transferId**: `string`

ID of the transfer.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:132](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L132)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/content/v1/transfers/{transferId}/chunksets/{chunksetId}/chunks/{chunkId}"`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:138](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L138)
