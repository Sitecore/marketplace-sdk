[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [ContentTransfer](../README.md) / CompleteChunkSetTransferData

# Type Alias: CompleteChunkSetTransferData

> **CompleteChunkSetTransferData** = `object`

Defined in: [packages/api/src/content-transfer/types.gen.ts:209](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L209)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/api/src/content-transfer/types.gen.ts:210](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L210)

***

### path

> **path**: `object`

Defined in: [packages/api/src/content-transfer/types.gen.ts:211](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L211)

#### chunksetId

> **chunksetId**: `string`

ID of the chunk set.

#### transferId

> **transferId**: `string`

ID of the transfer.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/api/src/content-transfer/types.gen.ts:221](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L221)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/content/v1/transfers/{transferId}/chunksets/{chunksetId}/complete"`

Defined in: [packages/api/src/content-transfer/types.gen.ts:227](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/content-transfer/types.gen.ts#L227)
