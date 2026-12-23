[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / CreateHostInput

# Type Alias: CreateHostInput

> **CreateHostInput** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:157](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L157)

A host creation request

## Properties

### analyticsIdentifiers?

> `optional` **analyticsIdentifiers?**: [`AnalyticsIdentifier`](AnalyticsIdentifier.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:200](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L200)

The list of analytics tracker identifiers mapped to the host, per language.

***

### editingHost?

> `optional` **editingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:187](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L187)

The rendering host.
Example value: Default

***

### homePageId?

> `optional` **homePageId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:192](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L192)

The identifier of the home page.
Example value: 110d559fdea542ea9c1c8a5df7e70ef9

***

### hostnames?

> `optional` **hostnames?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L170)

One or more hostnames.
Example value: [
"dev.skate-park.com",
"uat.skate-park.com"
]

***

### languageSettings?

> `optional` **languageSettings?**: [`SiteLanguageSettings`](SiteLanguageSettings.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:207](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L207)

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:162](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L162)

The name of the new host.
Example value: skate-park

***

### ~~renderingHost?~~

> `optional` **renderingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:182](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L182)

The rendering host.
Example value: Default

#### Deprecated

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:204](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L204)

The host settings collection.

***

### targetHostname?

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:175](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L175)

The target hostname.
Example value: www.skate-park.com

***

### thumbnail?

> `optional` **thumbnail?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:196](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L196)

The thumbnail information.
