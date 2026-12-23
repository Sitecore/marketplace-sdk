[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesGetPagePreviewUrlData

# Type Alias: PagesGetPagePreviewUrlData

> **PagesGetPagePreviewUrlData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6511](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6511)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6512](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6512)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6513](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6513)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6521](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6521)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page. To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6529](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6529)

#### language?

> `optional` **language?**: `string`

Language

The language code for the page content.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### variantId?

> `optional` **variantId?**: `string` \| `null`

Variantid

The unique identifier of the personalization or A/B/n test variant to preview. To get this ID, you can use the [List flow definitions](#operation/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the preview URL is retrieved for the specified variant. If you omit this value, the preview URL for the base page is returned.

#### version?

> `optional` **version?**: `number` \| `null`

Version

The version number of the page to retrieve the preview URL for.

***

### url

> **url**: `"/api/v1/pages/{pageId}/preview-url"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6555](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6555)
