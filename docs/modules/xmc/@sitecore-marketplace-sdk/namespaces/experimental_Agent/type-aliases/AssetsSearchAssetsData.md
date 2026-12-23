[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AssetsSearchAssetsData

# Type Alias: AssetsSearchAssetsData

> **AssetsSearchAssetsData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7437](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7437)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7438](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7438)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7439](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7439)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path?

> `optional` **path?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7447](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7447)

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7448](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7448)

#### language?

> `optional` **language?**: `string` \| `null`

Language

The language code to filter assets.

#### query?

> `optional` **query?**: `string` \| `null`

Query

The search term to filter assets.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### type?

> `optional` **type?**: `string` \| `null`

Type

The file type to filter assets such as image, video, or document.

***

### url

> **url**: `"/api/v1/assets/search"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7472](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7472)
