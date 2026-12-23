[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / TimelineEvent

# Type Alias: TimelineEvent

> **TimelineEvent** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5162](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5162)

TimelineEvent

Represents a timeline event.

## Properties

### dueDate?

> `optional` **dueDate?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5184](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5184)

Duedate

The due date of the timeline event in yyyy-mm-dd format.

***

### duration?

> `optional` **duration?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5174](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5174)

Duration

The duration of the timeline event in the specified units.

***

### title

> **title**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5168](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5168)

Title

The title of the timeline event.

***

### unit?

> `optional` **unit?**: [`TimelineEventUnit`](TimelineEventUnit.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5178](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5178)

Timeline duration unit: Either `Day` or `Week`.
