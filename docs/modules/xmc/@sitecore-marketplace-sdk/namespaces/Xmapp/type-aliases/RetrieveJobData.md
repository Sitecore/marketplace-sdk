[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / RetrieveJobData

# Type Alias: RetrieveJobData

> **RetrieveJobData** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1802](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1802)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1803](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1803)

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1804](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1804)

#### jobHandle

> **jobHandle**: `string`

The handle of the job. If you don’t know the handle of the job, first retrieve the list of site job statuses.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1810](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1810)

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/jobs/{jobHandle}/status"`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1816](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1816)
