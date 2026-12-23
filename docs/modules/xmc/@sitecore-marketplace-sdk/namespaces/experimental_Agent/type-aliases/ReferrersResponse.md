[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ReferrersResponse

# Type Alias: ReferrersResponse

> **ReferrersResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4280](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4280)

ReferrersResponse

How widely a content item is used, and a sample of what uses it.

## Properties

### items?

> `optional` **items?**: [`ReferrerModel`](ReferrerModel.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4292](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4292)

Items

A sample of the referring items that reference this one, capped. Read total_places for the full count.

***

### total\_places?

> `optional` **total\_places?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4286](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4286)

Total Places

How many distinct items reference this one. Null means the server could not answer. This should never be confused with zero.
