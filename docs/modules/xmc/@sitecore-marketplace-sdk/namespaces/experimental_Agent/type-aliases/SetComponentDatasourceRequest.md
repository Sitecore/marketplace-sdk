[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / SetComponentDatasourceRequest

# Type Alias: SetComponentDatasourceRequest

> **SetComponentDatasourceRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4537](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4537)

SetComponentDatasourceRequest

## Properties

### datasourceId

> **datasourceId**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4543](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4543)

Datasourceid

The unique identifier of the datasource to set for the component. To get this ID, you can use the [List datasources](#operation/datasources-list_datasources_by_page) endpoint.

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4549](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4549)

Language

The language for the datasource.

***

### variantId?

> `optional` **variantId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4557](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4557)

Variantid

The unique identifier of personalization or A/B/n test variant to update. To get this ID, you can use the [List flow definitions](#operation/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the datasource update applies only to the specified variant. If you omit this value, the change applies to the base page.
