[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / DataSourceItemModel

# Type Alias: DataSourceItemModel

> **DataSourceItemModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1946](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1946)

DataSourceItemModel

The item a component renders. This is where a page's visible text lives.

Deliberately lean: this model is repeated once per component and once per child, so anything
carried here is multiplied across the whole page response. When the response grows past the
client's inlining limit it is written to a file instead, the caller compresses it by hand, and
the content gets dropped in the process — so size here is not cosmetic, it decides whether the
content is usable at all. Children therefore omit `path` and `template`, which are derivable
from the parent, and empty field values are omitted everywhere.

## Properties

### children?

> `optional` **children?**: `DataSourceItemModel`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1984](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1984)

Children

Child items of the datasource, such as the individual teasers of a Teaser Group or tiles of a Tiles component. Page text often lives here rather than on the datasource itself.

***

### fields?

> `optional` **fields?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1976](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1976)

Fields

The datasource item's field values — the content actually shown on the page. Fields whose value is empty are omitted; call get_content_item_by_id on this item for the complete field list including empty ones.

#### Index Signature

\[`key`: `string`\]: `unknown`

***

### itemId?

> `optional` **itemId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1952](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1952)

Itemid

The unique identifier of the datasource item. Use this in the [Update a content item](#operation/content-update_content) endpoint to edit the text shown on the page.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1958](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1958)

Name

The name of the datasource item. Use this to distinguish between repeated components on the same page.

***

### path?

> `optional` **path?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1964](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1964)

Path

The full path to the datasource item. Omitted on children — a child's path is its parent's path plus its name.

***

### template?

> `optional` **template?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1970](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1970)

Template

The name of the template the datasource item uses. Omitted on children.
