[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / PagesSearchResult

# Type Alias: PagesSearchResult

> **PagesSearchResult** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:519](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L519)

The result of a page search, including the total count and a collection of result pages.

## Properties

### results?

> `optional` **results?**: [`Page`](Page.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:528](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L528)

The collection of result pages returned by the search.

***

### totalCount?

> `optional` **totalCount?**: `number`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:524](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L524)

The total number of pages found by the search.
Example value: 25
