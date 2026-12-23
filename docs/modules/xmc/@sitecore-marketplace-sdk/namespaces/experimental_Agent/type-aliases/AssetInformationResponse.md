[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AssetInformationResponse

# Type Alias: AssetInformationResponse

> **AssetInformationResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:257](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L257)

AssetInformationResponse

## Properties

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:263](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L263)

Id

The unique identifier of the asset.

***

### innerItem?

> `optional` **innerItem?**: [`InnerItemModel`](InnerItemModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:295](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L295)

Details about the inner item if the asset is a container item.

***

### metadata?

> `optional` **metadata?**: [`AssetInformationMetadata`](AssetInformationMetadata.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:291](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L291)

Additional metadata about the asset.

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:269](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L269)

Name

The name of the asset.

***

### size?

> `optional` **size?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:287](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L287)

Size

The size of the asset in bytes.

***

### type?

> `optional` **type?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:275](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L275)

Type

The type of asset, for example, image or document.

***

### url?

> `optional` **url?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:281](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L281)

Url

The URL where the asset can be accessed.
