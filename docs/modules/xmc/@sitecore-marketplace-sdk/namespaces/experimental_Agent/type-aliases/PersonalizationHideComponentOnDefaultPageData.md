[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PersonalizationHideComponentOnDefaultPageData

# Type Alias: PersonalizationHideComponentOnDefaultPageData

> **PersonalizationHideComponentOnDefaultPageData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7993](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7993)

## Properties

### body

> **body**: [`HideComponentRequest`](HideComponentRequest.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7994](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7994)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7995](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7995)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8003](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8003)

#### componentId

> **componentId**: `string`

Componentid

The unique identifier of the component to hide on the default page variant. To get this ID, you can use the [List components of a page](#operation/pages-get_all_components_by_page) endpoint to retrieve the list of components for a specific page.

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page that includes the default page variant where the component should be hidden. To get this ID, you can use the [List pages of a site](#operation/sites-get_all_pages_by_site) endpoint to retrieve the list of pages for a specific site.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8017](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8017)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/personalization/{pageId}/components/{componentId}/hide"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8023](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8023)
