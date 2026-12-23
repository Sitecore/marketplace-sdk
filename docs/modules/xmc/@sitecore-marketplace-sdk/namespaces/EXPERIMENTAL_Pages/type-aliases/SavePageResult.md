[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Pages](../README.md) / SavePageResult

# Type Alias: SavePageResult

> **SavePageResult** = `object`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:704](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L704)

## Properties

### errors?

> `optional` **errors?**: [`SavePageError`](SavePageError.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:708](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L708)

The list of errors that occurred during the save operation.

***

### newCreatedVersion?

> `optional` **newCreatedVersion?**: [`PageVersionInfo`](PageVersionInfo.md)

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:718](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L718)

***

### savedPage?

> `optional` **savedPage?**: [`SavedPage`](SavedPage.md)

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:709](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L709)

***

### validationErrors?

> `optional` **validationErrors?**: [`PageValidationError`](PageValidationError.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:713](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L713)

The list of validation errors that occurred during the save operation.

***

### warnings?

> `optional` **warnings?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-pages/types.gen.ts:717](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-pages/types.gen.ts#L717)

The list of warnings that occurred during the save operation.
