[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / FlowsResetComponentVariantData

# Type Alias: FlowsResetComponentVariantData

> **FlowsResetComponentVariantData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8147](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8147)

## Properties

### body

> **body**: [`ResetComponentRequest`](ResetComponentRequest.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8148](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8148)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8149](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8149)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8157](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8157)

#### flowId

> **flowId**: `string`

Flowid

The unique identifier of the A/B/n test or personalization that contains the variant to reset. To get this ID, you can use the [List flow definitions](#/operation/flows-list_flow_definitions_by_page) endpoint for the page and use the flow `ref` value.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8165](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8165)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/flows/{flowId}/variants/reset"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8171](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8171)
