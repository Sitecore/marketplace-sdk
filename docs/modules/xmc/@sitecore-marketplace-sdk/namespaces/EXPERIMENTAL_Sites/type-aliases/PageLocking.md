[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / PageLocking

# Type Alias: PageLocking

> **PageLocking** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:698](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L698)

## Properties

### canUnlock?

> `optional` **canUnlock?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:703](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L703)

Whether the current user can unlock the page for editing.
Example value: False

***

### isLocked?

> `optional` **isLocked?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:708](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L708)

Whether the page is currently locked for editing.
Example value: False

***

### lockedBy?

> `optional` **lockedBy?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:713](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L713)

If the page is locked, the user who locked it.
Example value: john.smith@skate-park.com

***

### lockedByCurrentUser?

> `optional` **lockedByCurrentUser?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:718](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L718)

Whether the page was locked by the current user.
Example value: False
