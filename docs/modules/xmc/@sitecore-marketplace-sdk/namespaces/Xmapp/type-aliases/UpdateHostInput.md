[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / UpdateHostInput

# Type Alias: UpdateHostInput

> **UpdateHostInput** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1211](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1211)

A host update request.

## Properties

### analyticsIdentifiers?

> `optional` **analyticsIdentifiers?**: [`AnalyticsIdentifier`](AnalyticsIdentifier.md)[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1247](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1247)

The list of analytics tracker identifiers mapped to the host, per language.

***

### homePageId?

> `optional` **homePageId?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1239](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1239)

The identifier of the home page.
Example value: 110d559fdea542ea9c1c8a5df7e70ef9

***

### hostnames?

> `optional` **hostnames?**: `string`[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1224](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1224)

One or more hostnames.
Example value: [
"dev.skate-park.com",
"uat.skate-park.com"
]

***

### languageSettings?

> `optional` **languageSettings?**: [`SiteLanguageSettings`](SiteLanguageSettings.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1254](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1254)

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1216](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1216)

Name of the host
Example value: skate-park

***

### renderingHost?

> `optional` **renderingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1234](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1234)

The rendering host.
Example value: Default

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1251](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1251)

The host settings collection.

***

### targetHostname?

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1229](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1229)

The target hostname.
Example value: www.skate-park.com

***

### thumbnail?

> `optional` **thumbnail?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:1243](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L1243)

The thumbnail information.
