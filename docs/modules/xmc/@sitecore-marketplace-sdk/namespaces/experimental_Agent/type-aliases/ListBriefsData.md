[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ListBriefsData

# Type Alias: ListBriefsData

> **ListBriefsData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8533](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8533)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8534](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8534)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8535](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8535)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path?

> `optional` **path?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8543](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8543)

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8544](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8544)

#### creator\_id?

> `optional` **creator\_id?**: `string` \| `null`

Creator Id

The unique identifier of the user who created the brief.

#### name?

> `optional` **name?**: `string` \| `null`

Name

The name of the brief to filter the list of briefs by. Supports partial matches, for example, if you specify 'summer', it will match briefs with names like 'Summer Campaign Brief' or '2026 Summer Product Launch Brief'.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

#### sort\_by?

> `optional` **sort\_by?**: `string` \| `null`

Sort By

The field by which to sort the list of briefs.

#### status?

> `optional` **status?**: `string` \| `null`

Status

The status of the brief, such as draft, active, or archived.

#### type\_id?

> `optional` **type\_id?**: `string` \| `null`

Type Id

The unique identifier of the brief type to filter briefs by. To get the list of brief type IDs, you can use the [List brief types](#operation/list-brief_types) endpoint.

***

### url

> **url**: `"/api/v1/brief"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:8580](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L8580)
