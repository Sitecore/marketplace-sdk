[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [Skills](../README.md) / ExtractableFile

# Type Alias: ExtractableFile

> **ExtractableFile** = `object`

Defined in: [packages/api/src/skills/types.gen.ts:41](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L41)

ExtractableFile

Model for files (documents, images) to be processed/analyzed for brand review.

## Properties

### auth?

> `optional` **auth?**: [`AuthenticationType`](AuthenticationType.md) \| `null`

Defined in: [packages/api/src/skills/types.gen.ts:75](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L75)

Authentication details for accessing the file (not needed for base64)

***

### detail?

> `optional` **detail?**: `"low"` \| `"auto"` \| `"high"` \| `null`

Defined in: [packages/api/src/skills/types.gen.ts:71](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L71)

Detail

Level of processing detail

***

### mimeType

> **mimeType**: [`DocumentMimeType`](DocumentMimeType.md) \| [`ImageMimeType`](ImageMimeType.md)

Defined in: [packages/api/src/skills/types.gen.ts:65](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L65)

Mimetype

MIME type of the file

***

### name

> **name**: `string`

Defined in: [packages/api/src/skills/types.gen.ts:47](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L47)

Name

Name of the file

***

### type

> **type**: `"document"` \| `"image"`

Defined in: [packages/api/src/skills/types.gen.ts:53](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L53)

Type

Type of the file

***

### url

> **url**: `string`

Defined in: [packages/api/src/skills/types.gen.ts:59](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/skills/types.gen.ts#L59)

Url

URL where the file can be downloaded or base64 encoded data
