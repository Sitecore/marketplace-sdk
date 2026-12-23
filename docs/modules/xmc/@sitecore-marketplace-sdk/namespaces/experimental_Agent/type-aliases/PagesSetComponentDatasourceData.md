[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesSetComponentDatasourceData

# Type Alias: PagesSetComponentDatasourceData

> **PagesSetComponentDatasourceData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6229](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6229)

## Properties

### body

> **body**: [`SetComponentDatasourceRequest`](SetComponentDatasourceRequest.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6230](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6230)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6231](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6231)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6239](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6239)

#### componentId

> **componentId**: `string`

Componentid

The unique identifier of the component on the page. To get this ID, use [Retrieve components on a page](#operation/pages-get_components_on_page).

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page.To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6253](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6253)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/pages/{pageId}/components/{componentId}/datasource"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6259](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6259)
