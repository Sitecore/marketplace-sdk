[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ExternalLink

# Type Alias: ExternalLink

> **ExternalLink** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2887](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2887)

ExternalLink

Represents an external link with reference to external systems

## Properties

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2906](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2906)

Id

The unique identifier of the related entity in the external system.

***

### relatedSystem?

> `optional` **relatedSystem?**: [`RelatedSystem`](RelatedSystem.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2894](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2894)

***

### relatedType?

> `optional` **relatedType?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2900](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2900)

Relatedtype

The type of the related entity in the external system, or null if not specified.

***

### type?

> `optional` **type?**: `"ExternalLink"`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:2893](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L2893)

Type

The type of the link, which is always 'ExternalLink' for this model.
