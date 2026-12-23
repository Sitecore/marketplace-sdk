[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [Agent](../README.md) / RemoveComponentResponse

# Type Alias: RemoveComponentResponse

> **RemoveComponentResponse** = `object`

Defined in: [packages/api/src/agent/types.gen.ts:4315](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L4315)

RemoveComponentResponse

## Properties

### affectedExperiments?

> `optional` **affectedExperiments?**: [`AffectedExperiment`](AffectedExperiment.md)[]

Defined in: [packages/api/src/agent/types.gen.ts:4333](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L4333)

Affectedexperiments

The A/B tests found on the removed component. `archived=True` only if this call successfully archived it.

***

### removedComponentId?

> `optional` **removedComponentId?**: `string`

Defined in: [packages/api/src/agent/types.gen.ts:4327](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L4327)

Removedcomponentid

The unique identifier of the removed component.

***

### success?

> `optional` **success?**: `boolean`

Defined in: [packages/api/src/agent/types.gen.ts:4321](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/agent/types.gen.ts#L4321)

Success

Whether the component was successfully removed.
