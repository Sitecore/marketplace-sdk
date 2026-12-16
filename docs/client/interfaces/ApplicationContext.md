[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / ApplicationContext

# Interface: ApplicationContext

Defined in: packages/core/dist/index.d.ts:486

What an app gets from `client.query('application.context')`: the host sends the
ApplicationRuntimeContext it was given, with the fields of `application` at the top
level.

A field typed `| null` is sent as `null` when it is empty, so check it with `!= null` or `?.`,
not `!== undefined`. `url` is never empty: a host doesn't start an app without it.

## Properties

### developer?

> `optional` **developer?**: `DeveloperInfo` \| `null`

Defined in: packages/core/dist/index.d.ts:499

***

### extensionPoints?

> `optional` **extensionPoints?**: `ApplicationExtensionPointContext`[]

Defined in: packages/core/dist/index.d.ts:498

***

### iconUrl?

> `optional` **iconUrl?**: `string` \| `null`

Defined in: packages/core/dist/index.d.ts:491

***

### id

> **id**: `string`

Defined in: packages/core/dist/index.d.ts:487

***

### installationId?

> `optional` **installationId?**: `string`

Defined in: packages/core/dist/index.d.ts:493

***

### marketplaceAppTenantId?

> `optional` **marketplaceAppTenantId?**: `string` \| `null`

Defined in: packages/core/dist/index.d.ts:494

***

### name?

> `optional` **name?**: `string`

Defined in: packages/core/dist/index.d.ts:489

***

### organizationId?

> `optional` **organizationId?**: `string`

Defined in: packages/core/dist/index.d.ts:495

***

### permissions?

> `optional` **permissions?**: `AppPermissions`

Defined in: packages/core/dist/index.d.ts:496

***

### resourceAccess?

> `optional` **resourceAccess?**: `ApplicationResourceContext`[]

Defined in: packages/core/dist/index.d.ts:497

***

### state?

> `optional` **state?**: `string` \| `null`

Defined in: packages/core/dist/index.d.ts:492

***

### type?

> `optional` **type?**: `string`

Defined in: packages/core/dist/index.d.ts:490

***

### url

> **url**: `string`

Defined in: packages/core/dist/index.d.ts:488
