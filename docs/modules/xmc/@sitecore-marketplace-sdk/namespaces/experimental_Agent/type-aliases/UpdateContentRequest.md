[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / UpdateContentRequest

# Type Alias: UpdateContentRequest

> **UpdateContentRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5455](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5455)

UpdateContentRequest

## Properties

### createNewVersion?

> `optional` **createNewVersion?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5475](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5475)

Createnewversion

Whether to create a new version of the content item.

***

### fields?

> `optional` **fields?**: \{\[`key`: `string`\]: `unknown`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5461](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5461)

Fields

A key-value map of fields to update for the content item. If null, fields will not be updated.

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5469](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5469)

Language

The language version of the content item to update.

***

### siteName?

> `optional` **siteName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5487](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5487)

Sitename

The unique name of the site where the content item resides.

***

### versionName?

> `optional` **versionName?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5481](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5481)

Versionname

The name for the new version, displayed beside the version number. This is only applicable if `createNewVersion` is true.
