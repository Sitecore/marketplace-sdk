[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceFlowResponseV1

# Type Alias: ExperienceFlowResponseV1

> **ExperienceFlowResponseV1** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2206](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2206)

ExperienceFlowResponseV1

Response model for the v1 create personalization endpoint, matching the pre-AI-6608 shape.

## Properties

### archived?

> `optional` **archived?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2254](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2254)

Archived

Whether the flow definition (A/B/n test or personalization) is archived.

***

### businessProcess?

> `optional` **businessProcess?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2302](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2302)

Businessprocess

The business process associated with the flow definition (A/B/n test or personalization).

***

### channels?

> `optional` **channels?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2278](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2278)

Channels

A list of channels associated with the flow definition (A/B/n test or personalization), such as web or mobile.

***

### clientKey?

> `optional` **clientKey?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2212](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2212)

Clientkey

The client key associated with the flow definition (A/B/n test or personalization).

***

### dashboardLinks?

> `optional` **dashboardLinks?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2290](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2290)

Dashboardlinks

A list of dashboard links for the experience (A/B/n test or personalization), or null if none.

***

### friendlyId?

> `optional` **friendlyId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2260](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2260)

Friendlyid

A user-friendly identifier for the flow definition (A/B/n test or personalization).

***

### href?

> `optional` **href?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2218](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2218)

Href

The URL of the flow definition (A/B/n test or personalization).

***

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2242](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2242)

Modifiedat

The timestamp when the flow definition (A/B/n test or personalization) was last modified.

***

### modifiedByRef?

> `optional` **modifiedByRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2236](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2236)

Modifiedbyref

A reference identifier for the user who last modified the flow definition (A/B/n test or personalization).

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2230](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2230)

Name

The name of the flow definition (A/B/n test or personalization).

***

### notificationEnabled?

> `optional` **notificationEnabled?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2348](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2348)

Notificationenabled

Whether notifications are enabled for the flow definition (A/B/n test or personalization).

***

### ref?

> `optional` **ref?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2224](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2224)

Ref

A reference identifier for the flow definition (A/B/n test or personalization).

***

### revision?

> `optional` **revision?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2248](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2248)

Revision

The revision number of the flow definition (A/B/n test or personalization).

***

### revisions?

> `optional` **revisions?**: [`FlowDefinitionRevisions`](FlowDefinitionRevisions.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2338](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2338)

Links to the revisions of the flow definition.

***

### sampleSizeConfig?

> `optional` **sampleSizeConfig?**: [`FlowDefinitionSampleSizeConfigV1`](FlowDefinitionSampleSizeConfigV1.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2342](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2342)

The sample size configuration for the flow definition.

***

### schedule?

> `optional` **schedule?**: [`FlowDefinitionSchedule`](FlowDefinitionSchedule.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2334](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2334)

The schedule configuration for the flow definition.

***

### siteId?

> `optional` **siteId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2308](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2308)

Siteid

The unique identifier of the site associated with the A/B/n test or personalization.

***

### status?

> `optional` **status?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2330](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2330)

Status

The current status of the flow definition (A/B/n test or personalization).

***

### subtype?

> `optional` **subtype?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2272](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2272)

Subtype

The subtype of the flow definition (A/B/n test or personalization).

***

### tags?

> `optional` **tags?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2296](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2296)

Tags

A list of tags associated with the flow definition (A/B/n test or personalization), or null if none.

***

### traffic?

> `optional` **traffic?**: [`ExperienceTrafficV1`](ExperienceTrafficV1.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2312](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2312)

The traffic distribution configuration for the personalization experience (A/B/n test or personalization).

***

### transpiledVariants?

> `optional` **transpiledVariants?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2318](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2318)

Transpiledvariants

A list of transpiled variants for the flow definition (A/B/n test or personalization), or null if none.

***

### triggers?

> `optional` **triggers?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2284](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2284)

Triggers

A list of triggers for the flow definition (A/B/n test or personalization), or null if none.

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2266](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2266)

Type

The type of the flow definition (A/B/n test or personalization).

***

### variants?

> `optional` **variants?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2324](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2324)

Variants

A list of variants for the flow definition (A/B/n test or personalization), or null if none.
