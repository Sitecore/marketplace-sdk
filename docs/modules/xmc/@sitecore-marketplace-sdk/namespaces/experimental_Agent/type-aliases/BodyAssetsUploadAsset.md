[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / BodyAssetsUploadAsset

# Type Alias: BodyAssetsUploadAsset

> **BodyAssetsUploadAsset** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:495](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L495)

Body_assets-upload_asset

## Properties

### file

> **file**: `Blob` \| `File`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:501](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L501)

File

The file to upload as an asset. You must select a file from your local machine.

***

### upload\_request

> **upload\_request**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:530](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L530)

Upload Request

A JSON string containing the following parameters for uploading an asset:
-  `name` - the name of the asset.

- `itemPath` - the path to the asset.

- `language` - the language code of the asset.

- `extension` - the asset's file extension.

- `siteName` - the name of the site. process.

JSON structure with example values:

```json
{
"name":  "{YOUR_ASSETNAME}.jpg",
"itemPath": "/sitecore/Media Library/Images",
"language": "en",
"extension": "jpg",
"siteName": "skate-park"
}
