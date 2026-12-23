[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / PageHtmlResponse

# Type Alias: PageHtmlResponse

> **PageHtmlResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3878](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3878)

PageHtmlResponse

Response model containing the HTML content of a page.

## Properties

### html?

> `optional` **html?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3890](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3890)

Html

The HTML content of the page.

***

### pageId?

> `optional` **pageId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3884](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3884)

Pageid

The unique identifier of the page.

***

### renderingHostUrl?

> `optional` **renderingHostUrl?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:3896](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L3896)

Renderinghosturl

The origin (scheme and host only) of the rendering host that produced html. Root-relative asset references in `html` are resolved against this origin, not the site's public hostname, which may point to a separate deployment with different build hashes. The value is empty if the origin cannot be determined, in which case callers should fall back rather than fail.
