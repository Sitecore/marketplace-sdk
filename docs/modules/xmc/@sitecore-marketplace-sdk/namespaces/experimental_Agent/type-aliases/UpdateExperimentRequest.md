[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / UpdateExperimentRequest

# Type Alias: UpdateExperimentRequest

> **UpdateExperimentRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5535](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5535)

UpdateExperimentRequest

## Properties

### archived?

> `optional` **archived?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5547](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5547)

Archived

Whether to archive the A/B/n test.

***

### goal\_type?

> `optional` **goal\_type?**: [`GoalType`](GoalType.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5555](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5555)

How the A/B/n test evaluates the performance of its variants:

- `pageViewGoal` - measures the number of page views.
- `bouncersGoal` - measures the number of bounces.
- `exitsGoal` - measures the number of exits.

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5541](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5541)

Name

The updated name of the A/B/n test.

***

### targeted\_pages?

> `optional` **targeted\_pages?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5561](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5561)

Targeted Pages

The updated list of page paths to target for the experiment.

***

### variants?

> `optional` **variants?**: [`Variant`](Variant.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5567](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5567)

Variants

An updated list of variants to use for the A/B/n test. Traffic splits must sum to 100 and exactly one variant must be marked as control.
