[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / MoveComponentRequest

# Type Alias: MoveComponentRequest

> **MoveComponentRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3763](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3763)

MoveComponentRequest

Request to move a component instance before or after a sibling.

## Properties

### insertAfterComponentId?

> `optional` **insertAfterComponentId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3781](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3781)

Insertaftercomponentid

The page-component instance ID after which to move the component.

***

### insertBeforeComponentId?

> `optional` **insertBeforeComponentId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3775](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3775)

Insertbeforecomponentid

The ID of the page-component instance before which to move the component.

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3787](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3787)

Language

The language of the page version to update.

***

### targetPlaceholderPath?

> `optional` **targetPlaceholderPath?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3769](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3769)

Targetplaceholderpath

The destination placeholder path for the moved component.
