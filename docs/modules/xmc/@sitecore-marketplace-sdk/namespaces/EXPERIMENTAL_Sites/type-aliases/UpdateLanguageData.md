[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / UpdateLanguageData

# Type Alias: UpdateLanguageData

> **UpdateLanguageData** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:2467](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L2467)

## Properties

### body

> **body**: [`EditLanguageInput`](EditLanguageInput.md)

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:2471](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L2471)

Input parameters

***

### path

> **path**: `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:2472](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L2472)

#### isoCode

> **isoCode**: `string`

Regional ISO code of the language to update

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:2478](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L2478)

#### environmentId?

> `optional` **environmentId?**: `string`

The identifier of the environment.

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/languages/{isoCode}"`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:2488](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L2488)
