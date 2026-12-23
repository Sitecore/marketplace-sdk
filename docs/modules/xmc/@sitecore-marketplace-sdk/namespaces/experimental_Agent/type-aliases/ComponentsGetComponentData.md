[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ComponentsGetComponentData

# Type Alias: ComponentsGetComponentData

> **ComponentsGetComponentData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7361](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7361)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7362](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7362)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7363](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7363)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7371](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7371)

#### componentId

> **componentId**: `string`

Componentid

The unique identifier of the component. To get this ID, use [List components of a page](#operation/pages-get_all_components_by_page).

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7379](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7379)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/components/{componentId}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7385](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7385)
