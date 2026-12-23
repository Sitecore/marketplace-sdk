[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ResetComponentRequest

# Type Alias: ResetComponentRequest

> **ResetComponentRequest** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4340](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4340)

ResetComponentRequest

Request model for resetting a component variant in a flow

## Properties

### component\_id

> **component\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4364](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4364)

Component Id

The unique identifier of the component with personalization or A/B test variant to reset. To get this ID, use [List components of a page](#operation/pages-get_all_components_by_page).

***

### language?

> `optional` **language?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4346](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4346)

Language

The language code for the page.

***

### page\_id

> **page\_id**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4358](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4358)

Page Id

The unique identifier of the page containing the variant. To get this ID, use [List pages of a site](#operation/sites-get_all_pages_by_site).

***

### page\_version?

> `optional` **page\_version?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4352](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4352)

Page Version

The version of the page to use, or null for the latest version.

***

### variant\_id?

> `optional` **variant\_id?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4372](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4372)

Variant Id

The unique identifier of the personalization or A/B testing variant to reset. To get this ID, you can use the [List flow definitions](https://api-docs.sitecore.com/sai/agent-api/flow-definitions/flows-list_flow_definitions_by_page) endpoint. Use the `transpiledVariants[].ref`, or `variants[].ref` when available.

If you provide this value, the specified personalization or A/B test variant is reset. For personalization only, if you omit this value, the component on the default page variant is reset.
