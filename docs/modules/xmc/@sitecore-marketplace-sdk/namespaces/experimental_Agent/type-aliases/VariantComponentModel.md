[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / VariantComponentModel

# Type Alias: VariantComponentModel

> **VariantComponentModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5676](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5676)

VariantComponentModel

## Properties

### componentId?

> `optional` **componentId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5682](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5682)

Componentid

The unique identifier of the component.

***

### componentName?

> `optional` **componentName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5704](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5704)

Componentname

The internal name of the component.

***

### componentRenderingId?

> `optional` **componentRenderingId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5688](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5688)

Componentrenderingid

The unique identifier of the component rendering definition.

***

### datasourcePath?

> `optional` **datasourcePath?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5698](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5698)

Datasourcepath

The path to the datasource used by the variant component, or null if not applicable.

***

### variantStrategy?

> `optional` **variantStrategy?**: [`VariantStrategy`](VariantStrategy.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5692](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5692)

The variant strategy applied to this component. Either HIDE, SWAP, COPY, or null.
