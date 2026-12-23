[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AffectedExperiment

# Type Alias: AffectedExperiment

> **AffectedExperiment** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L170)

AffectedExperiment

Details about the experiment affected by component cleanup and archive status.

## Properties

### archived?

> `optional` **archived?**: `boolean`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:200](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L200)

Archived

Whether the experiment was archived. `true` only if this call actually archived it.

***

### componentId?

> `optional` **componentId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:194](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L194)

Componentid

The unique instance ID of the component the test runs on.

***

### error?

> `optional` **error?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:206](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L206)

Error

The reason why archiving failed, when archived is `false`. Null when archived is `true`.

***

### flowId?

> `optional` **flowId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:176](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L176)

Flowid

The unique identifier of the A/B/n test.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:182](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L182)

Name

The A/B test's display name.

***

### pageId?

> `optional` **pageId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:188](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L188)

Pageid

The unique identifier of the page the test's component lives on.
