[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExperimentFlowResponse

# Type Alias: ExperimentFlowResponse

> **ExperimentFlowResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2575](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2575)

ExperimentFlowResponse

## Properties

### archived?

> `optional` **archived?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2623](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2623)

Archived

Whether the flow definition (A/B/n test or personalization) is archived.

***

### businessProcess?

> `optional` **businessProcess?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2659](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2659)

Businessprocess

The business process associated with the flow definition (A/B/n test or personalization).

***

### channels?

> `optional` **channels?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2641](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2641)

Channels

A list of channels associated with the flow definition (A/B/n test or personalization), such as web or mobile.

***

### clientKey?

> `optional` **clientKey?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2581](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2581)

Clientkey

The client key associated with the flow definition (A/B/n test or personalization).

***

### friendlyId?

> `optional` **friendlyId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2629](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2629)

Friendlyid

A user-friendly identifier for the flow definition (A/B/n test or personalization).

***

### goals?

> `optional` **goals?**: [`ExperimentGoalModel`](ExperimentGoalModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2715](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2715)

The goals tracked for the experiment, keyed by goal identifier.

***

### href?

> `optional` **href?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2587](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2587)

Href

The URL of the flow definition (A/B/n test or personalization).

***

### modifiedAt?

> `optional` **modifiedAt?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2611](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2611)

Modifiedat

The timestamp when the flow definition (A/B/n test or personalization) was last modified.

***

### modifiedByRef?

> `optional` **modifiedByRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2605](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2605)

Modifiedbyref

A reference identifier for the user who last modified the flow definition (A/B/n test or personalization).

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2599](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2599)

Name

The name of the flow definition (A/B/n test or personalization).

***

### notificationEnabled?

> `optional` **notificationEnabled?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2701](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2701)

Notificationenabled

Whether notifications are enabled for the flow definition (A/B/n test or personalization).

***

### ref?

> `optional` **ref?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2593](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2593)

Ref

A reference identifier for the flow definition (A/B/n test or personalization).

***

### revision?

> `optional` **revision?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2617](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2617)

Revision

The revision number of the flow definition (A/B/n test or personalization).

***

### revisions?

> `optional` **revisions?**: [`FlowDefinitionRevisions`](FlowDefinitionRevisions.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2691](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2691)

Links to the revisions of the flow definition (A/B/n test or personalization).

***

### sampleSizeConfig?

> `optional` **sampleSizeConfig?**: [`FlowDefinitionSampleSizeConfigV2`](FlowDefinitionSampleSizeConfigV2.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2695](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2695)

The sample size configuration for the flow definition (A/B/n test or personalization).

***

### schedule?

> `optional` **schedule?**: [`FlowDefinitionSchedule`](FlowDefinitionSchedule.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2687](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2687)

The schedule configuration for the flow definition (A/B/n test or personalization).

***

### siteId?

> `optional` **siteId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2665](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2665)

Siteid

The unique identifier of the site associated with the A/B/n test or personalization.

***

### status?

> `optional` **status?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2683](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2683)

Status

The current status of the flow definition (A/B/n test or personalization).

***

### subtype?

> `optional` **subtype?**: `"EXPERIMENT"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2707](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2707)

Subtype

The subtype of the flow definition (A/B/n test or personalization), identifying it as an A/B experiment.

***

### tags?

> `optional` **tags?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2653](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2653)

Tags

A list of tags associated with the flow definition (A/B/n test or personalization), or null if none.

***

### traffic?

> `optional` **traffic?**: [`ExperimentTraffic`](ExperimentTraffic.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2711](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2711)

The traffic distribution configuration for the A/B/n test.

***

### transpiledVariants?

> `optional` **transpiledVariants?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2671](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2671)

Transpiledvariants

A list of transpiled variants for the flow definition (A/B/n test or personalization), or null if none.

***

### triggers?

> `optional` **triggers?**: `unknown`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2647](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2647)

Triggers

A list of triggers for the flow definition (A/B/n test or personalization), or null if none.

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2635](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2635)

Type

The type of the flow definition (A/B/n test or personalization).

***

### variants?

> `optional` **variants?**: [`ExperimentVariantModel`](ExperimentVariantModel.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2677](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2677)

Variants

A list of variants for the experiment (A/B/n test or personalization), or null if none.
