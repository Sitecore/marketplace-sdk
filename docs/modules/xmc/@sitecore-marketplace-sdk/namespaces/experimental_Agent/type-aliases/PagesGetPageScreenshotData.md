[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesGetPageScreenshotData

# Type Alias: PagesGetPageScreenshotData

> **PagesGetPageScreenshotData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6377](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6377)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6378](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6378)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6379](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6379)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6387](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6387)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page. To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6395](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6395)

#### height?

> `optional` **height?**: `number`

Height

The height of the screenshot in pixels.

#### language?

> `optional` **language?**: `string`

Language

The language code for the page.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### variantId?

> `optional` **variantId?**: `string` \| `null`

Variantid

The unique identifier of the personalization or A/B/n test variant to show in the screenshot. To get this ID, you can use the [List flow definitions](#operation/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the screenshot is captured for the specified variant. If you omit this value, the screenshot is captured for the base page.

#### version

> **version**: `number`

Version

The version number of the page to retrieve the screenshot for.

#### width?

> `optional` **width?**: `number`

Width

The width of the screenshot in pixels.

***

### url

> **url**: `"/api/v1/pages/{pageId}/screenshot"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6433](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6433)
