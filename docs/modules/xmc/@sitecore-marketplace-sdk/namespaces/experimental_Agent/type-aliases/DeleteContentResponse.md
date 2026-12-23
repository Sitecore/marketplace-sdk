[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / DeleteContentResponse

# Type Alias: DeleteContentResponse

> **DeleteContentResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2082](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2082)

DeleteContentResponse

## Properties

### affectedComponents?

> `optional` **affectedComponents?**: [`AffectedComponent`](AffectedComponent.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2100](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2100)

Affectedcomponents

The components that referenced the deleted item. This is always populated regardless of `remove_references`.  You will see `removed=True` when the component was cleaned up.

***

### affectedExperiments?

> `optional` **affectedExperiments?**: [`AffectedExperiment`](AffectedExperiment.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2106](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2106)

Affectedexperiments

The A/B tests found on affected components. You will see `archived=True` only when the component was actually removed and the test was successfully archived.

***

### archiveId?

> `optional` **archiveId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2112](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2112)

Archiveid

The unique ID of the recycle bin entry the item was moved to. Use it to find or restore the item.

***

### archiveName?

> `optional` **archiveName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2118](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2118)

Archivename

Name of the Sitecore archive the item was moved to.

***

### deletedId?

> `optional` **deletedId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2094](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2094)

Deletedid

The unique identifier of the deleted content item.

***

### success?

> `optional` **success?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2088](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2088)

Success

Whether the content item was deleted successfully.
