[**@sitecore-marketplace-sdk/api**](../../../../README.md)

***

[@sitecore-marketplace-sdk/api](../../../../README.md) / [Sites](../README.md) / UpdateHostData

# Type Alias: UpdateHostData

> **UpdateHostData** = `object`

Defined in: [packages/api/src/sites/types.gen.ts:3378](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/sites/types.gen.ts#L3378)

## Properties

### body

> **body**: [`UpdateHostInput`](UpdateHostInput.md)

Defined in: [packages/api/src/sites/types.gen.ts:3382](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/sites/types.gen.ts#L3382)

New parameter values for the host.

***

### path

> **path**: `object`

Defined in: [packages/api/src/sites/types.gen.ts:3383](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/sites/types.gen.ts#L3383)

#### hostId

> **hostId**: `string`

The identifier of the host.

#### siteId

> **siteId**: `string`

The identifier of the site.

***

### query?

> `optional` **query?**: `object`

Defined in: [packages/api/src/sites/types.gen.ts:3393](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/sites/types.gen.ts#L3393)

#### environmentId?

> `optional` **environmentId?**: `string`

The identifier of the environment

#### sitecoreContextId?

> `optional` **sitecoreContextId?**: `string`

The Sitecore context ID.

***

### url

> **url**: `"/api/v1/sites/{siteId}/hosts/{hostId}"`

Defined in: [packages/api/src/sites/types.gen.ts:3403](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/sites/types.gen.ts#L3403)
