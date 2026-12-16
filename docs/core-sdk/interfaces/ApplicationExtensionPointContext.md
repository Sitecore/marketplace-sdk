[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / ApplicationExtensionPointContext

# Interface: ApplicationExtensionPointContext

Defined in: [packages/core/src/shared-types.ts:139](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L139)

Represents an extension point in an application runtime context.

## Properties

### extensionPointId

> **extensionPointId**: `string`

Defined in: [packages/core/src/shared-types.ts:140](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L140)

***

### meta?

> `optional` **meta?**: [`ApplicationExtensionPointMetaContext`](ApplicationExtensionPointMetaContext.md)[]

Defined in: [packages/core/src/shared-types.ts:143](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L143)

***

### route?

> `optional` **route?**: `string` \| `null`

Defined in: [packages/core/src/shared-types.ts:142](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L142)

`null` when the extension point has no route of its own
