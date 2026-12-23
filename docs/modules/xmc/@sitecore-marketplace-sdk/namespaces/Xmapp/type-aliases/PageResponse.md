[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / PageResponse

# Type Alias: PageResponse

> **PageResponse** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:628](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L628)

## Properties

### children?

> `optional` **children?**: `PageResponse`[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:640](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L640)

Children of the page.

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:655](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L655)

The page's display name.
Example value: Site Home

***

### hasChildren?

> `optional` **hasChildren?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:685](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L685)

Whether the page has any child pages.
Example value: True

***

### hasPresentation?

> `optional` **hasPresentation?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:680](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L680)

If set to true, this page can be rendered in the XM Cloud Pages application. This endpoint is set to false for the root item of the site, as well as for the folders if there are any.
Example value: True

***

### hasVersions?

> `optional` **hasVersions?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:636](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L636)

Indicates whether the page has versions in the queried language.

***

### id?

> `optional` **id?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:645](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L645)

The identifier of the page.
Example value: 68900348a3b84eb8ac7df4d179c25727

***

### insertOptions?

> `optional` **insertOptions?**: [`PageInsertOption`](PageInsertOption.md)[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:632](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L632)

Insert options for the page.

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:660](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L660)

The page language.
Example value: en-US

***

### locking?

> `optional` **locking?**: [`PageLocking`](PageLocking.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:687](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L687)

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:650](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L650)

The page's system name.
Example value: Home

***

### parentId?

> `optional` **parentId?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:675](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L675)

The identifier of the page's parent.
Example value: 4bc0c81a280b4b13890b7b074b9d68f4

***

### path?

> `optional` **path?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:692](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L692)

The path for the page.
Example value: Sitecore/Content/Home/Categories/Products/MyProduct

***

### permissions?

> `optional` **permissions?**: [`Permissions`](Permissions.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:686](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L686)

***

### templateId?

> `optional` **templateId?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:670](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L670)

The identifier of the template this page is based on.
Example value: 6fe7d6551e3d4c2780105777f06c6c4f

***

### version?

> `optional` **version?**: `number`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:665](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L665)

The current version of the page.
Example value: 1
