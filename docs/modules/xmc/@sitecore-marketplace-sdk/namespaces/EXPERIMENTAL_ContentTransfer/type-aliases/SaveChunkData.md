[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_ContentTransfer](../README.md) / SaveChunkData

# Type Alias: SaveChunkData

> **SaveChunkData** = `object`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:161](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L161)

## Properties

### body

> **body**: `Blob` \| `File`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:162](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L162)

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L163)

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

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:177](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L177)

#### isMedia?

> `optional` **isMedia?**: `boolean`

Indicates whether this chunk is media. Default is false.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/content/v1/transfers/{transferId}/chunksets/{chunksetId}/chunks/{chunkId}"`

Defined in: [packages/xmc/src/experimental/client-content-transfer/types.gen.ts:187](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-content-transfer/types.gen.ts#L187)
