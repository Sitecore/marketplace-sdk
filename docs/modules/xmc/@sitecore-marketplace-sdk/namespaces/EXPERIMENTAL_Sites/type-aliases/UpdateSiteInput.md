[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / UpdateSiteInput

# Type Alias: UpdateSiteInput

> **UpdateSiteInput** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1467](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1467)

A site update request.

## Properties

### brandKitId?

> `optional` **brandKitId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1508](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1508)

The identifier of the brand kit associated with this site.
Example value: e3f1c5a2-4b6d-4a3e-9f1b-2d3c4b5a6e7f

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1477](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1477)

The description for the site.
Example value: New site for Brand A in English-speaking countries.

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1472](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1472)

The display name for the site.
Example value: Skate Park Site

***

### editorProfiles?

> `optional` **editorProfiles?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1521](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1521)

The list of text editor profiles associated with the site.
Example value: [
"e2102e93-424a-4a99-a066-7750dbf41b28",
"530f7907-6eec-4b7a-9fcc-98aef2719232"
]

***

### errorPages?

> `optional` **errorPages?**: [`ErrorPages`](ErrorPages.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1491](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1491)

***

### resetThumbnail?

> `optional` **resetThumbnail?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1513](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1513)

Whether the thumbnail should be reset. True - thumbnail will be reset to automatic. False - thumbnail will not be reset.
Example value: True

***

### shared?

> `optional` **shared?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1490](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1490)

Whether the site should be marked as shared or not. True - site will be shared. False - site will not be marked as shared.
Example value: True

***

### sortOrder?

> `optional` **sortOrder?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1496](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1496)

The sort order of the site.
Example value: 100

***

### supportedLanguages?

> `optional` **supportedLanguages?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1485](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1485)

The list of languages supported by Sitecore.
Example value: [
"en-US",
"en-CA"
]

***

### ~~targetHostname?~~

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1503](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1503)

The target hostname of the site.
Example value: skatepark.local

#### Deprecated
