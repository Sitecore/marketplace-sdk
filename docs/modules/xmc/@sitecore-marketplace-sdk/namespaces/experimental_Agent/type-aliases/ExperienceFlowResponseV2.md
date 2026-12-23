[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperienceFlowResponseV2

# Type Alias: ExperienceFlowResponseV2

> **ExperienceFlowResponseV2** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2353](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2353)

ExperienceFlowResponseV2

## Properties

### archived?

> `optional` **archived?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2401](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2401)

Archived

Whether the flow definition (A/B/n test or personalization) is archived.

***

### businessProcess?

> `optional` **businessProcess?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2437](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2437)

Businessprocess

The business process associated with the flow definition (A/B/n test or personalization).

***

### channels?

> `optional` **channels?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2419](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2419)

Channels

A list of channels associated with the flow definition (A/B/n test or personalization), such as web or mobile.

***

### clientKey?

> `optional` **clientKey?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2359](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2359)

Clientkey

The client key associated with the flow definition (A/B/n test or personalization).

***

### dashboardLinks?

> `optional` **dashboardLinks?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2495](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2495)

Dashboardlinks

A list of dashboard links for the experience, or null if none.

***

### friendlyId?

> `optional` **friendlyId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2407](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2407)

Friendlyid

A user-friendly identifier for the flow definition (A/B/n test or personalization).

***

### href?

> `optional` **href?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2365](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2365)

Href

The URL of the flow definition (A/B/n test or personalization).

***

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2389](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2389)

Modifiedat

The timestamp when the flow definition was last modified (A/B/n test or personalization).

***

### modifiedByRef?

> `optional` **modifiedByRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2383](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2383)

Modifiedbyref

A reference identifier for the user who last modified the flow definition (A/B/n test or personalization).

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2377](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2377)

Name

The name of the flow definition (A/B/n test or personalization).

***

### notificationEnabled?

> `optional` **notificationEnabled?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2479](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2479)

Notificationenabled

Whether notifications are enabled for the flow definition (A/B/n test or personalization).

***

### ref?

> `optional` **ref?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2371](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2371)

Ref

A reference identifier for the flow definition (A/B/n test or personalization).

***

### revision?

> `optional` **revision?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2395](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2395)

Revision

The revision number of the flow definition (A/B/n test or personalization).

***

### revisions?

> `optional` **revisions?**: [`FlowDefinitionRevisions`](FlowDefinitionRevisions.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2469](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2469)

Links to the revisions of the flow definition.

***

### sampleSizeConfig?

> `optional` **sampleSizeConfig?**: [`FlowDefinitionSampleSizeConfigV2`](FlowDefinitionSampleSizeConfigV2.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2473](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2473)

The sample size configuration for the flow definition.

***

### schedule?

> `optional` **schedule?**: [`FlowDefinitionSchedule`](FlowDefinitionSchedule.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2465](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2465)

The schedule configuration for the flow definition (A/B/n test or personalization).

***

### siteId?

> `optional` **siteId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2443](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2443)

Siteid

The unique identifier of the site associated with A/B/n test or personalization.

***

### status?

> `optional` **status?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2461](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2461)

Status

The current status of the flow definition (A/B/n test or personalization).

***

### subtype?

> `optional` **subtype?**: `"EXPERIENCE"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2485](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2485)

Subtype

The subtype of the flow definition (A/B/n test or personalization), identifying it as a personalization experience.

***

### tags?

> `optional` **tags?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2431](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2431)

Tags

A list of tags associated with the flow definition (A/B/n test or personalization), or null if none.

***

### traffic?

> `optional` **traffic?**: [`ExperienceTrafficV2`](ExperienceTrafficV2.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2489](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2489)

The traffic distribution configuration for the personalization experience.

***

### transpiledVariants?

> `optional` **transpiledVariants?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2449](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2449)

Transpiledvariants

A list of transpiled variants for the flow definition (A/B/n test or personalization), or null if none. `variantId` is typically in `transpiledVariants[].tasks[].input.template` as serialized JSON.

***

### triggers?

> `optional` **triggers?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2425](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2425)

Triggers

A list of triggers for the flow definition (A/B/n test or personalization), or null if none.

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2413](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2413)

Type

The type of the flow definition (A/B/n test or personalization).

***

### variants?

> `optional` **variants?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2455](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2455)

Variants

A list of variants for the flow definition (A/B/n test or personalization), or null if none.
