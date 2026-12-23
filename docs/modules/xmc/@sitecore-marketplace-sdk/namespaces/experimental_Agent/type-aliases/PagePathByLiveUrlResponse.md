[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PagePathByLiveUrlResponse

# Type Alias: PagePathByLiveUrlResponse

> **PagePathByLiveUrlResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3970](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3970)

PagePathByLiveUrlResponse

## Properties

### hasPresentation?

> `optional` **hasPresentation?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3988](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3988)

Haspresentation

Whether the page has presentation details.

***

### insertOptions?

> `optional` **insertOptions?**: [`PagePathInsertOptionModel`](PagePathInsertOptionModel.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3998](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3998)

Insertoptions

Insert options for the page.

***

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3976](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3976)

Itemid

The unique identifier of the page.

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4004](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4004)

Language

The language in which the page was resolved. For locale-prefixed URLs, such as /fr/..., this reflects the language identified from the URL. Use the returned language value in subsequent requests to read or update the page’s field values for the correct language version; otherwise, the request may default to English.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3982](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3982)

Name

The name of the page.

***

### template?

> `optional` **template?**: [`PagePathTemplateModel`](PagePathTemplateModel.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3992](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3992)

The template details of the page.
