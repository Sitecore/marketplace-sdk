[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / FlowsListFlowDefinitionsByPageData

# Type Alias: FlowsListFlowDefinitionsByPageData

> **FlowsListFlowDefinitionsByPageData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8041](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8041)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8042](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8042)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8043](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8043)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8051](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8051)

#### pageId

> **pageId**: `string`

Pageid

The unique identifier of the page for which to retrieve flow definitions (A/B/n tests or personalizations). To get this ID, you can use the [List pages of a site](#operation/sites-get_all_pages_by_site) endpoint to retrieve the list of pages for a specific site.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8059](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8059)

#### language?

> `optional` **language?**: `string`

Language

The language version of the page to filter flow definitions (A/B/n tests or personalizations).

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### status?

> `optional` **status?**: `string`

Status

The status to filter flow definitions (A/B/n tests or personalizations), such as active, paused, or draft.

***

### url

> **url**: `"/api/v1/flows/by-page/{pageId}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8077](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8077)
