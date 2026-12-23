[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AffectedComponent

# Type Alias: AffectedComponent

> **AffectedComponent** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:115](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L115)

AffectedComponent

## Properties

### componentId?

> `optional` **componentId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L133)

Componentid

The unique instance ID of the rendering — same ID used by remove_component_on_page.

***

### componentRenderingId?

> `optional` **componentRenderingId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:139](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L139)

Componentrenderingid

The unique identifier of the component rendering definition.

***

### error?

> `optional` **error?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L163)

Error

The reason why removal failed, when removed is `false` and removal was attempted. Null when removed is `true` or removal was never attempted.

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:151](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L151)

Language

The language version of the page layout.

***

### pageId?

> `optional` **pageId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:121](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L121)

Pageid

The unique identifier of the page containing the referencing component.

***

### pageName?

> `optional` **pageName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:127](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L127)

Pagename

The human-readable display name of the page.

***

### placeholderKey?

> `optional` **placeholderKey?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:145](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L145)

Placeholderkey

The placeholder path where the component lives.

***

### removed?

> `optional` **removed?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:157](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L157)

Removed

Whether the component was removed. `true` if cascade removed the component and `false` if left in place.
