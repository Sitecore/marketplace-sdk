[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / Site

# Type Alias: Site

> **Site** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:969](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L969)

A site response entity.

## Properties

### brandKitId?

> `optional` **brandKitId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1015](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1015)

The identifier of the brand kit associated with this site.
Example value: e3f1c5a2-4b6d-4a3e-9f1b-2d3c4b5a6e7f

***

### collectionId?

> `optional` **collectionId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:995](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L995)

The identifier of the collection to which the site belongs.
Example value: 5aae1eeaea2440bf96f11f43da82c77b

***

### created?

> `optional` **created?**: `string`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1000](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1000)

The date when the site was created.
Example value: 2019-08-24T14:15:22Z

***

### createdBy?

> `optional` **createdBy?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1005](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1005)

The ID of the user who created the site.
Example value: L6kfw52ZVf

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:984](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L984)

The description of the site.
Example value: New site for Brand A in English-speaking countries

***

### displayName?

> `optional` **displayName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:989](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L989)

The display name of the site.
Example value: Skate Park Website

***

### errorPages?

> `optional` **errorPages?**: [`ErrorPages`](ErrorPages.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1037](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1037)

***

### errorPagesConfiguration?

> `optional` **errorPagesConfiguration?**: [`ErrorPagesConfiguration`](ErrorPagesConfiguration.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1038](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1038)

***

### hosts?

> `optional` **hosts?**: [`Host`](Host.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1028](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1028)

The list of hosts that the site resolves to.

***

### id?

> `optional` **id?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:974](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L974)

The identifier of the site.
Example value: 497f6eca-6276-4993-bfeb-53cbbbba6f08

***

### languages?

> `optional` **languages?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1024](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1024)

The list of languages in use by the site.
Example value: [
"en-US",
"en-CA"
]

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:979](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L979)

The name of the site.
Example value: skate-park

***

### permissions?

> `optional` **permissions?**: [`Permissions`](Permissions.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1016](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1016)

***

### properties?

> `optional` **properties?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1048](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1048)

The read-only properties of the site.

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1042](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1042)

The settings for the site.

***

### sortOrder?

> `optional` **sortOrder?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1010](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1010)

Sort order of the site.
Example value: 100

***

### supportedLanguages?

> `optional` **supportedLanguages?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1036](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1036)

The list of languages supported by Sitecore.
Example value: [
"en-US",
"en-CA"
]

***

### thumbnail?

> `optional` **thumbnail?**: [`Thumbnail`](Thumbnail.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:990](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L990)
