[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / SiteInformationResponse

# Type Alias: SiteInformationResponse

> **SiteInformationResponse** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4803](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4803)

SiteInformationResponse

## Properties

### brand\_information?

> `optional` **brand\_information?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4821](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4821)

Brand Information

Information about the brand associated with the site.

***

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4809](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4809)

Itemid

The unique identifier of the item.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4815](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4815)

Name

The name of the site.

***

### non\_visual\_content\_locations?

> `optional` **non\_visual\_content\_locations?**: [`NonVisualContentLocationModel`](NonVisualContentLocationModel.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4839](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4839)

Non Visual Content Locations

A list of non-visual content locations associated with the site.

***

### page\_locations?

> `optional` **page\_locations?**: [`PageLocationModel`](PageLocationModel.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4833](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4833)

Page Locations

A list of page locations (pages and page folders) associated with the site. The `is_page_folder` flag helps identify which ones are pages and which ones are page folders.

***

### rootPath?

> `optional` **rootPath?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4827](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4827)

Rootpath

The root path of the site.
