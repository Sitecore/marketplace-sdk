[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / GetBriefTypeByIdData

# Type Alias: GetBriefTypeByIdData

> **GetBriefTypeByIdData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8698](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8698)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8699](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8699)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8700](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8700)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8708](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8708)

#### brief\_type\_id

> **brief\_type\_id**: `string`

Brief Type Id

The unique identifier of the brief type to retrieve. To get this ID, you can use the [List brief types](#operation/list-brief_types) endpoint to retrieve the list of brief types available in your organization.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8716](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8716)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/brief/brief-types/{brief_type_id}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8722](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8722)
