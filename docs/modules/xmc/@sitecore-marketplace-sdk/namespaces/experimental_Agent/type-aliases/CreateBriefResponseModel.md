[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreateBriefResponseModel

# Type Alias: CreateBriefResponseModel

> **CreateBriefResponseModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1553](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1553)

CreateBriefResponseModel

## Properties

### contributors?

> `optional` **contributors?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1603](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1603)

Contributors

A list of users who are contributors to the brief, or null if no contributors.

***

### createdBy?

> `optional` **createdBy?**: [`ExternalLink`](ExternalLink.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1607](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1607)

The user who created the brief.

***

### createdOn?

> `optional` **createdOn?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1613](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1613)

Createdon

The ISO 8601 timestamp when the brief was created.

***

### fields?

> `optional` **fields?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1589](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1589)

Fields

Dictionary of field names to their values.

#### Index Signature

\[`key`: `string`\]: `unknown`

***

### icon?

> `optional` **icon?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1565](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1565)

Icon

The icon associated with the brief.

***

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1559](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1559)

Id

The unique identifier of the created brief.

***

### isTemplate?

> `optional` **isTemplate?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1597](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1597)

Istemplate

Whether the brief is a template

***

### locale?

> `optional` **locale?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1583](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1583)

Locale

The locale code in the format xx-XX.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1571](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1571)

Name

The name of the brief.

***

### status?

> `optional` **status?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1577](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1577)

Status

The status of the brief. *Draft* by default.

***

### updatedBy?

> `optional` **updatedBy?**: [`ExternalLink`](ExternalLink.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1617](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1617)

The user who last updated the brief.

***

### updatedOn?

> `optional` **updatedOn?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1623](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1623)

Updatedon

The ISO 8601 timestamp when the brief was last updated.
