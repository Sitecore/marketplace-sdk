[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperimentsUpdateAbTestData

# Type Alias: ExperimentsUpdateAbTestData

> **ExperimentsUpdateAbTestData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7646](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7646)

## Properties

### body

> **body**: [`UpdateExperimentRequest`](UpdateExperimentRequest.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7647](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7647)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7648](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7648)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7656](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7656)

#### flowId

> **flowId**: `string`

Flowid

The unique identifier of the A/B/n test to update. To get this ID, you can use the [List flow definitions](#/operation/flows-list_flow_definitions_by_page) endpoint for the page and use the flow `ref` value.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7664](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7664)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/experiments/{flowId}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7670](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7670)
