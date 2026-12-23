[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / PageLocking

# Type Alias: PageLocking

> **PageLocking** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:326](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L326)

## Properties

### canUnlock?

> `optional` **canUnlock?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:331](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L331)

Whether the current user can unlock the page for editing.
Example value: False

***

### isLocked?

> `optional` **isLocked?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:336](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L336)

Whether the page is currently locked for editing.
Example value: False

***

### lockedBy?

> `optional` **lockedBy?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:341](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L341)

If the page is locked, the user who locked it.
Example value: john.smith@skate-park.com

***

### lockedByCurrentUser?

> `optional` **lockedByCurrentUser?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:346](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L346)

Whether the page was locked by the current user.
Example value: False
