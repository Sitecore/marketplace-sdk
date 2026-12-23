[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / CreateComponentDatasourceRequest

# Type Alias: CreateComponentDatasourceRequest

> **CreateComponentDatasourceRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1628](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1628)

CreateComponentDatasourceRequest

## Properties

### children?

> `optional` **children?**: `object`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1648](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1648)

Children

A list of child datasource objects, or null if none.

***

### dataFields

> **dataFields**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1640](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1640)

Datafields

A key-value map of data field names and their values for the datasource.

#### Index Signature

\[`key`: `string`\]: `unknown`

***

### language?

> `optional` **language?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1656](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1656)

Language

The language code for the datasource.

***

### siteName

> **siteName**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1634](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1634)

Sitename

The name of the site for which the datasource is created.
