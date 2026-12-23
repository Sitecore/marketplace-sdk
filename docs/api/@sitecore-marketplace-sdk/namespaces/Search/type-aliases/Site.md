[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [Search](../README.md) / Site

# Type Alias: Site

> **Site** = `object`

Defined in: [packages/api/src/search/types.gen.ts:159](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/search/types.gen.ts#L159)

## Properties

### id?

> `optional` **id?**: `string`

Defined in: [packages/api/src/search/types.gen.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/search/types.gen.ts#L163)

Id is the unique identifier of the site (XM Cloud site id when Origin is "xmcloud").

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/api/src/search/types.gen.ts:167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/search/types.gen.ts#L167)

Name is the human-readable site name shown in the UI.

***

### origin?

> `optional` **origin?**: `string`

Defined in: [packages/api/src/search/types.gen.ts:171](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/search/types.gen.ts#L171)

Origin is "xmcloud" for sites sourced from XM Cloud or "manual" for externally-defined sites.

***

### url?

> `optional` **url?**: `string`

Defined in: [packages/api/src/search/types.gen.ts:175](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/search/types.gen.ts#L175)

Url is the absolute root URL of the site to crawl.
