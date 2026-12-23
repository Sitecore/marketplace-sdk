[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / CreateHostInput

# Type Alias: CreateHostInput

> **CreateHostInput** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:132](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L132)

A host creation request

## Properties

### analyticsIdentifiers?

> `optional` **analyticsIdentifiers?**: [`AnalyticsIdentifier`](AnalyticsIdentifier.md)[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:168](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L168)

The list of analytics tracker identifiers mapped to the host, per language.

***

### homePageId?

> `optional` **homePageId?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:160](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L160)

The identifier of the home page.
Example value: 110d559fdea542ea9c1c8a5df7e70ef9

***

### hostnames?

> `optional` **hostnames?**: `string`[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:145](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L145)

One or more hostnames.
Example value: [
"dev.skate-park.com",
"uat.skate-park.com"
]

***

### languageSettings?

> `optional` **languageSettings?**: [`SiteLanguageSettings`](SiteLanguageSettings.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:175](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L175)

***

### name

> **name**: `string`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:137](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L137)

The name of the new host.
Example value: skate-park

***

### renderingHost?

> `optional` **renderingHost?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:155](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L155)

The rendering host.
Example value: Default

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:172](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L172)

The host settings collection.

***

### targetHostname?

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:150](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L150)

The target hostname.
Example value: www.skate-park.com

***

### thumbnail?

> `optional` **thumbnail?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:164](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L164)

The thumbnail information.
