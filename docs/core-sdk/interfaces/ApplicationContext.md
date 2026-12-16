[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / ApplicationContext

# Interface: ApplicationContext

Defined in: [packages/core/src/shared-types.ts:154](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L154)

What an app gets from `client.query('application.context')`: the host sends the
[ApplicationRuntimeContext](ApplicationRuntimeContext.md) it was given, with the fields of `application` at the top
level.

A field typed `| null` is sent as `null` when it is empty, so check it with `!= null` or `?.`,
not `!== undefined`. `url` is never empty: a host doesn't start an app without it.

## Properties

### developer?

> `optional` **developer?**: [`DeveloperInfo`](DeveloperInfo.md) \| `null`

Defined in: [packages/core/src/shared-types.ts:167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L167)

***

### extensionPoints?

> `optional` **extensionPoints?**: [`ApplicationExtensionPointContext`](ApplicationExtensionPointContext.md)[]

Defined in: [packages/core/src/shared-types.ts:166](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L166)

***

### iconUrl?

> `optional` **iconUrl?**: `string` \| `null`

Defined in: [packages/core/src/shared-types.ts:159](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L159)

***

### id

> **id**: `string`

Defined in: [packages/core/src/shared-types.ts:155](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L155)

***

### installationId?

> `optional` **installationId?**: `string`

Defined in: [packages/core/src/shared-types.ts:161](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L161)

***

### marketplaceAppTenantId?

> `optional` **marketplaceAppTenantId?**: `string` \| `null`

Defined in: [packages/core/src/shared-types.ts:162](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L162)

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/core/src/shared-types.ts:157](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L157)

***

### organizationId?

> `optional` **organizationId?**: `string`

Defined in: [packages/core/src/shared-types.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L163)

***

### permissions?

> `optional` **permissions?**: [`AppPermissions`](AppPermissions.md)

Defined in: [packages/core/src/shared-types.ts:164](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L164)

***

### resourceAccess?

> `optional` **resourceAccess?**: [`ApplicationResourceContext`](ApplicationResourceContext.md)[]

Defined in: [packages/core/src/shared-types.ts:165](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L165)

***

### state?

> `optional` **state?**: `string` \| `null`

Defined in: [packages/core/src/shared-types.ts:160](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L160)

***

### type?

> `optional` **type?**: `string`

Defined in: [packages/core/src/shared-types.ts:158](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L158)

***

### url

> **url**: `string`

Defined in: [packages/core/src/shared-types.ts:156](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L156)
