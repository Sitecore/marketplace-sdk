[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / Host

# Type Alias: Host

> **Host** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:253](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L253)

A host response entity

## Properties

### analyticsIdentifiers?

> `optional` **analyticsIdentifiers?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:305](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L305)

The list of analytics tracker identifiers mapped to the host, per language.
Example value: [
{
"name": "skate-park",
"language": "en-US"
}
]

***

### created?

> `optional` **created?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:313](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L313)

The date when the host was created.
Example value: 2019-08-24T14:15:22Z

***

### createdBy?

> `optional` **createdBy?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:318](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L318)

The ID of the user who created the host.
Example value: L6kfw52ZVf

***

### homePageId?

> `optional` **homePageId?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:281](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L281)

The identifier of the home page.
Example value: 5aae1eeaea2440bf96f11f43da82c77b

***

### hostnames?

> `optional` **hostnames?**: `string`[] \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:271](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L271)

One or more hostnames.
Example value: [
"dev.skate-park.com",
"uat.skate-park.com"
]

***

### id?

> `optional` **id?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:258](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L258)

The host ID.
Example value: 5aae1eeaea2440bf96f11f43da82c77b

***

### languageSettings?

> `optional` **languageSettings?**: [`SiteLanguageSettings`](SiteLanguageSettings.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:308](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L308)

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:263](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L263)

The name of the site host.
Example value: skate-park

***

### permissions?

> `optional` **permissions?**: [`Permissions`](Permissions.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:283](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L283)

***

### properties?

> `optional` **properties?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:293](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L293)

Readonly host properties collection.

***

### renderingHost?

> `optional` **renderingHost?**: [`RenderingHost`](RenderingHost.md)

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:282](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L282)

***

### settings?

> `optional` **settings?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:287](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L287)

The host settings collection.

***

### targetHostname?

> `optional` **targetHostname?**: `string` \| `null`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:276](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L276)

The target hostname.
Example value: www.skate-park.com
