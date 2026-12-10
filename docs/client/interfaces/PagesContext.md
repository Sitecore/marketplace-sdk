[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / PagesContext

# Interface: PagesContext

Defined in: packages/core/dist/index.d.ts:581

The site and the page that are open in Pages. The fields are the ones Pages sends; a field that
is not declared here is a compile error, not `any`. Parts whose shape is not described are
`unknown`: check them before use.

## Properties

### pageInfo?

> `optional` **pageInfo?**: [`PagesContextPageInfo`](PagesContextPageInfo.md)

Defined in: packages/core/dist/index.d.ts:583

***

### siteInfo?

> `optional` **siteInfo?**: [`PagesContextSiteInfo`](PagesContextSiteInfo.md)

Defined in: packages/core/dist/index.d.ts:582
