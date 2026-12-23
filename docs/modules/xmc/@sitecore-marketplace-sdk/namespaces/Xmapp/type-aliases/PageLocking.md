[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / PageLocking

# Type Alias: PageLocking

> **PageLocking** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:594](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L594)

## Properties

### canUnlock?

> `optional` **canUnlock?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:599](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L599)

If set to true, canUnlock gives you permission to unlock a Page entity.
Example value: False

***

### isLocked?

> `optional` **isLocked?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:604](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L604)

If set to true, isLocked denotes that the Page entity has been locked.
Example value: False

***

### lockedBy?

> `optional` **lockedBy?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:609](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L609)

If the Page entity is locked, lockedBy provides information about which user locked the entity.
Example value: john.smith@skate-park.com

***

### lockedByCurrentUser?

> `optional` **lockedByCurrentUser?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:614](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L614)

If set to true, lockedByCurrentUser denotes whether the Page entity was locked by the currently authenticated user.
Example value: False
