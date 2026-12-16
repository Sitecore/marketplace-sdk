[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / PagesContext

# Interface: PagesContext

Defined in: [packages/core/src/shared-types.ts:262](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L262)

The site and the page that are open in Pages. The fields are the ones Pages sends; a field that
is not declared here is a compile error, not `any`. Parts whose shape is not described are
`unknown`: check them before use.

## Properties

### pageInfo?

> `optional` **pageInfo?**: [`PagesContextPageInfo`](PagesContextPageInfo.md)

Defined in: [packages/core/src/shared-types.ts:264](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L264)

***

### siteInfo?

> `optional` **siteInfo?**: [`PagesContextSiteInfo`](PagesContextSiteInfo.md)

Defined in: [packages/core/src/shared-types.ts:263](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L263)
