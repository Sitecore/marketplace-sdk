[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesGetPageHtmlData

# Type Alias: PagesGetPageHtmlData

> **PagesGetPageHtmlData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6451](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6451)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6452](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6452)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6453](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6453)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6461](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6461)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page. To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6469](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6469)

#### language

> **language**: `string`

Language

The language code for the page content.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### variantId?

> `optional` **variantId?**: `string` \| `null`

Variantid

The unique identifier of the personalization or A/B/n test variant to use. To get this ID, you can use the [List flow definitions](#operation/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the HTML content is retrieved for the specified variant. If you omit this value, the HTML content for the base page is returned.

#### version?

> `optional` **version?**: `number` \| `null`

Version

The version number of the page to retrieve.

***

### url

> **url**: `"/api/v1/pages/{pageId}/html"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6495](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6495)
