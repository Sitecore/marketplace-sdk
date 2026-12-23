[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / UpdateHostInput

# Type Alias: UpdateHostInput

> **UpdateHostInput** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1392](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1392)

A host update request.

## Properties

### analyticsIdentifiers?

> `optional` **analyticsIdentifiers?**: [`AnalyticsIdentifier`](AnalyticsIdentifier.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1435](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1435)

The list of analytics tracker identifiers mapped to the host, per language.

***

### editingHost?

> `optional` **editingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1422](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1422)

The rendering host.
Example value: Default

***

### homePageId?

> `optional` **homePageId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1427](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1427)

The identifier of the home page.
Example value: 110d559fdea542ea9c1c8a5df7e70ef9

***

### hostnames?

> `optional` **hostnames?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1405](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1405)

One or more hostnames.
Example value: [
"dev.skate-park.com",
"uat.skate-park.com"
]

***

### languageSettings?

> `optional` **languageSettings?**: [`SiteLanguageSettings`](SiteLanguageSettings.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1442](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1442)

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1397](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1397)

Name of the host
Example value: skate-park

***

### ~~renderingHost?~~

> `optional` **renderingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1417](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1417)

The rendering host.
Example value: Default

#### Deprecated

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1439](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1439)

The host settings collection.

***

### targetHostname?

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1410](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1410)

The target hostname.
Example value: www.skate-park.com

***

### thumbnail?

> `optional` **thumbnail?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:1431](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L1431)

The thumbnail information.
