[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ListBrandContextResponse

# Type Alias: ListBrandContextResponse

> **ListBrandContextResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3593](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3593)

ListBrandContextResponse

Model for a brand context summary (used in the list endpoint)

## Properties

### brandContextId?

> `optional` **brandContextId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3599](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3599)

Brandcontextid

The unique identifier of the brand context.

***

### createdDateTime?

> `optional` **createdDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3623](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3623)

Createddatetime

Date and time the brand context was created.

***

### displayName?

> `optional` **displayName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3605](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3605)

Displayname

The display name of the brand context.

***

### runStatus?

> `optional` **runStatus?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3617](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3617)

Runstatus

The status of the most recent bootstrap run. Null if the brand context has never been bootstrapped.

***

### sourceRef?

> `optional` **sourceRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3611](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3611)

Sourceref

The source URL the brand context was bootstrapped from. Null if it was not bootstrapped from a site.

***

### updatedDateTime?

> `optional` **updatedDateTime?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3629](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3629)

Updateddatetime

Date and time the brand context was last updated.
