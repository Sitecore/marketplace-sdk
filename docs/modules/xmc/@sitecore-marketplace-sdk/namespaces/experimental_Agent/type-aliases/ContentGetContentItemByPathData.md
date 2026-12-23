[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ContentGetContentItemByPathData

# Type Alias: ContentGetContentItemByPathData

> **ContentGetContentItemByPathData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7047](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7047)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7048](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7048)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7049](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7049)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path?

> `optional` **path?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7057](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7057)

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7058](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7058)

#### failOnNotFound?

> `optional` **failOnNotFound?**: `boolean` \| `null`

Failonnotfound

Determines the behavior when the content item is not found.

#### item\_path

> **item\_path**: `string`

Item Path

The path of the content item in the content tree.

#### language?

> `optional` **language?**: `string` \| `null`

Language

The language version of the content item to be retrieved.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/content"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7082](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7082)
