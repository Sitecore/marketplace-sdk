[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagesGetPagePathByLiveUrlData

# Type Alias: PagesGetPagePathByLiveUrlData

> **PagesGetPagePathByLiveUrlData** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6330](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6330)

## Properties

### body?

> `optional` **body?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6331](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6331)

***

### headers?

> `optional` **headers?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6332](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6332)

#### x-sc-job-id?

> `optional` **x-sc-job-id?**: `unknown`

X-Sc-Job-Id

A unique identifier for the job, used to trace, audit, and revert actions performed by an AI agent through the Agent API.

***

### path?

> `optional` **path?**: `never`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6340](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6340)

***

### query

> **query**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6341](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6341)

#### deep?

> `optional` **deep?**: `boolean`

Deep

Whether to search the site's published routes when the standard lookup cannot find the page. Set to `true` when a page you know exists is returned as not found, for example when its public URL differs from its item name in Sitecore. This lookup can take significantly longer.

#### live\_url

> **live\_url**: `string`

Live Url

The full public URL of the page to resolve. The URL must be absolute and include the page path.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/pages/path-by-url"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6359](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6359)
