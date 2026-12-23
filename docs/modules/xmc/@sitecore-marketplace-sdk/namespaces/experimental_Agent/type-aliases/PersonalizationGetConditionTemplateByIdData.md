[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PersonalizationGetConditionTemplateByIdData

# Type Alias: PersonalizationGetConditionTemplateByIdData

> **PersonalizationGetConditionTemplateByIdData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7903](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7903)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7904](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7904)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7905](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7905)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7913](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7913)

#### template\_id

> **template\_id**: `string`

Template Id

The unique identifier of the condition template. To get this ID, you can use the [List personalization condition templates](#/operation/personalization-get_condition_templates) endpoint to retrieve the list of available condition templates.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7921](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7921)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/personalization/condition-templates/{template_id}"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:7927](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L7927)
