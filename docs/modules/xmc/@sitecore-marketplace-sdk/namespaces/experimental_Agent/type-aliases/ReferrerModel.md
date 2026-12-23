[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ReferrerModel

# Type Alias: ReferrerModel

> **ReferrerModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4231](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4231)

ReferrerModel

An item that references another, and the field that makes the reference.

## Properties

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4237](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4237)

Id

The unique identifier of the item that references this content.

***

### kind?

> `optional` **kind?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4261](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4261)

Kind

The kind of the referring item, indicating whether the referring item is a page, a component, or could not be classified.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4243](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4243)

Name

The name of the referring item.

***

### page\_item\_id?

> `optional` **page\_item\_id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4267](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4267)

Page Item Id

The page this referrer sits on. If the referrer is a page, this is the page itself; otherwise, it is the nearest page ancestor. Empty when no ancestor is a page, or when the lookup did not answer for one.

***

### page\_url?

> `optional` **page\_url?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4273](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4273)

Page Url

That page's own address, as the CMS holds it. Empty when the page is unknown or has none; NEVER composed from a hostname.

***

### path?

> `optional` **path?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4249](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4249)

Path

The path of the referring item.

***

### via?

> `optional` **via?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4255](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4255)

Via

The field on the referring item that makes the reference.
