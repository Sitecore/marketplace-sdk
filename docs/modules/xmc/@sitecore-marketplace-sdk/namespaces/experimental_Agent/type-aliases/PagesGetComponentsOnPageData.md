[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesGetComponentsOnPageData

# Type Alias: PagesGetComponentsOnPageData

> **PagesGetComponentsOnPageData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6099](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6099)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6100](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6100)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6101](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6101)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6109](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6109)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page from which to retrieve components. To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6117](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6117)

#### includeRenderingDetails?

> `optional` **includeRenderingDetails?**: `boolean`

Includerenderingdetails

Whether the response includes rendering details for each component.

#### language?

> `optional` **language?**: `string` \| `null`

Language

The language code for filtering components.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### variantId?

> `optional` **variantId?**: `string` \| `null`

Variantid

The unique identifier of the  personalization or A/B/n test variant on the page. To get this ID, you can use the [List flow definitions](https://api-docs.sitecore.com/sai/agent-api/flow-definitions/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the endpoint returns components of the specified variant. If you omit this value, the endpoint returns components of the base page.

#### version?

> `optional` **version?**: `number` \| `null`

Version

The version number of the page to retrieve components from.

***

### url

> **url**: `"/api/v1/pages/{pageId}/components"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6149](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6149)
