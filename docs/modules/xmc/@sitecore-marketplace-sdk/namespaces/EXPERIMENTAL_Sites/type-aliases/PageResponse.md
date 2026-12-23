[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / PageResponse

# Type Alias: PageResponse

> **PageResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:732](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L732)

## Properties

### children?

> `optional` **children?**: `PageResponse`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:745](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L745)

Children of the page.

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:760](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L760)

The page's display name.
Example value: Site Home

***

### hasChildren?

> `optional` **hasChildren?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:790](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L790)

Whether the page has any child pages.
Example value: True

***

### hasPresentation?

> `optional` **hasPresentation?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:785](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L785)

If set to true, this page can be rendered in the SitecoreAI Pages application. This value is automatically set to false for the root item of the site, as well as for the folders if there are any.
Example value: True

***

### hasVersions?

> `optional` **hasVersions?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:741](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L741)

Whether the page has versions in the queried language.
Example value: True

***

### id?

> `optional` **id?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:750](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L750)

The page identifier.
Example value: 68900348a3b84eb8ac7df4d179c25727

***

### insertOptions?

> `optional` **insertOptions?**: [`PageInsertOption`](PageInsertOption.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:736](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L736)

Insert options for the page.

***

### isLatestPublishableVersion?

> `optional` **isLatestPublishableVersion?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:795](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L795)

Whether the page version is latest publishable version
Example value: True

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:765](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L765)

The page language.
Example value: en-US

***

### locking?

> `optional` **locking?**: [`PageLocking`](PageLocking.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:797](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L797)

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:755](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L755)

The page's system name.
Example value: Home

***

### parentId?

> `optional` **parentId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:780](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L780)

The identifier of the page's parent.
Example value: 4bc0c81a280b4b13890b7b074b9d68f4

***

### path?

> `optional` **path?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:802](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L802)

The path for the page.
Example value: Sitecore/Content/Home/Categories/Products/MyProduct

***

### permissions?

> `optional` **permissions?**: [`Permissions`](Permissions.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:796](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L796)

***

### route?

> `optional` **route?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:807](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L807)

The public-facing URL path relative to the site's root.
Example value: /Aboutus

***

### templateId?

> `optional` **templateId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:775](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L775)

The identifier of the template this page is based on.
Example value: 6fe7d6551e3d4c2780105777f06c6c4f

***

### version?

> `optional` **version?**: `number`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:770](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L770)

The current version of the page.
Example value: 1
