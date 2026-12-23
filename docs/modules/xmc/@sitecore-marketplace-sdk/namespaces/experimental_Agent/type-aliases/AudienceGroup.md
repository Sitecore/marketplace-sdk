[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AudienceGroup

# Type Alias: AudienceGroup

> **AudienceGroup** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:474](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L474)

AudienceGroup

## Properties

### conditions?

> `optional` **conditions?**: [`AudienceCondition`](AudienceCondition.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:484](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L484)

Conditions

The list of individual conditions that form this group.

***

### eventSource?

> `optional` **eventSource?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:490](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L490)

Eventsource

The optional typed event source key, for example, `form`, `search`, or `custom`. When set, all conditions in the group are collapsed into a single event-instance check against this event type.

***

### operator?

> `optional` **operator?**: [`Operator`](Operator.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:478](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L478)

The boolean operator combining the conditions within this group.
