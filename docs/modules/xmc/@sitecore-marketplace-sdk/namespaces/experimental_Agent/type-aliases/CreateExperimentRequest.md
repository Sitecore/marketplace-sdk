[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreateExperimentRequest

# Type Alias: CreateExperimentRequest

> **CreateExperimentRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1750](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1750)

CreateExperimentRequest

## Properties

### component\_id

> **component\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1774](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1774)

Component Id

The unique identifier of the component to A/B/n test.

***

### goal\_type

> **goal\_type**: [`GoalType`](GoalType.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1788](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1788)

How the A/B/n test evaluates the performance of its variants:

- `pageViewGoal` - measures the number of page views.
- `bouncersGoal` - measures the number of bounces.
- `exitsGoal` - measures the number of exits.

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1768](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1768)

Language

The language code for the A/B/n test.

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1780](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1780)

Name

The name of the A/B/n test.

***

### page\_id

> **page\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1762](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1762)

Page Id

The unique identifier of the page that includes the component to A/B/n test.

***

### site\_id

> **site\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1756](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1756)

Site Id

The unique identifier of the site.

***

### targeted\_pages?

> `optional` **targeted\_pages?**: `string`[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1794](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1794)

Targeted Pages

A list of page paths where you want to track the A/B/n test goal.

***

### variants

> **variants**: [`Variant`](Variant.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1800](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1800)

Variants

A list of variants to use for the A/B/n test. Traffic splits must sum to 100 and exactly one variant must be marked as control.
