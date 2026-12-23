[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PersonalizationUpdatePersonalizationVersionData

# Type Alias: PersonalizationUpdatePersonalizationVersionData

> **PersonalizationUpdatePersonalizationVersionData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7945](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7945)

## Properties

### body

> **body**: [`UpdatePersonalizationRequest`](UpdatePersonalizationRequest.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7946](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7946)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7947](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7947)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7955](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7955)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page for which to update a personalization variant. To get this ID, you can use the [List pages of a site](#operation/sites-get_all_pages_by_site) endpoint to retrieve the list of pages for a specific site.

#### variantId

> **variantId**: `string`

Variantid

The unique identifier of the personalization variant to be updated. To get this ID, you can use the [List personalization variants by page](#/operation/personalization-get_personalization_versions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7969](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7969)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/personalization/{pageId}/versions/{variantId}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7975](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7975)
