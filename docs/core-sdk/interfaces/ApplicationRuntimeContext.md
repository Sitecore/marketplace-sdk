[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / ApplicationRuntimeContext

# Interface: ApplicationRuntimeContext

Defined in: [packages/core/src/shared-types.ts:191](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L191)

Represents the runtime context of an application. A field typed `| null` is sent as `null`
when it is empty.

## Properties

### application

> **application**: `object`

Defined in: [packages/core/src/shared-types.ts:195](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L195)

#### iconUrl?

> `optional` **iconUrl?**: `string` \| `null`

#### id

> **id**: `string`

#### name

> **name**: `string`

#### state

> **state**: `string` \| `null`

#### type

> **type**: `string`

#### url

> **url**: `string`

***

### developer?

> `optional` **developer?**: [`DeveloperInfo`](DeveloperInfo.md) \| `null`

Defined in: [packages/core/src/shared-types.ts:206](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L206)

***

### extensionPoints?

> `optional` **extensionPoints?**: [`ApplicationExtensionPointContext`](ApplicationExtensionPointContext.md)[]

Defined in: [packages/core/src/shared-types.ts:205](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L205)

***

### installationId

> **installationId**: `string`

Defined in: [packages/core/src/shared-types.ts:192](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L192)

***

### marketplaceAppTenantId?

> `optional` **marketplaceAppTenantId?**: `string` \| `null`

Defined in: [packages/core/src/shared-types.ts:193](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L193)

***

### organizationId?

> `optional` **organizationId?**: `string`

Defined in: [packages/core/src/shared-types.ts:194](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L194)

***

### permissions?

> `optional` **permissions?**: [`AppPermissions`](AppPermissions.md)

Defined in: [packages/core/src/shared-types.ts:203](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L203)

***

### resourceAccess?

> `optional` **resourceAccess?**: [`ApplicationResourceContext`](ApplicationResourceContext.md)[]

Defined in: [packages/core/src/shared-types.ts:204](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L204)
