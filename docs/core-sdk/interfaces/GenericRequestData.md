[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / GenericRequestData

# Interface: GenericRequestData

Defined in: [packages/core/src/shared-types.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L14)

## Properties

### body?

> `optional` **body?**: `ArrayBuffer`

Defined in: [packages/core/src/shared-types.ts:44](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L44)

The request body, which must be provided as an ArrayBuffer.
This is typically used for sending binary data or serialized content.

***

### contextId?

> `optional` **contextId?**: `string`

Defined in: [packages/core/src/shared-types.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L19)

An optional context ID associated with the request.
This can be used to identify or group related requests.

***

### headers?

> `optional` **headers?**: `Record`\<`string`, `string`\>

Defined in: [packages/core/src/shared-types.ts:38](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L38)

Optional headers to include in the request.
These headers can be used to provide additional metadata or configuration
for the request, such as authentication tokens or content type.

***

### method?

> `optional` **method?**: `string`

Defined in: [packages/core/src/shared-types.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L31)

The HTTP method to use for the request (e.g., 'GET', 'POST', 'PUT', 'DELETE').
Defaults to 'GET' if not specified.

***

### path

> **path**: `string`

Defined in: [packages/core/src/shared-types.ts:25](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L25)

The API endpoint path, which can be relative or absolute.
For example: '/api/resource' or 'https://example.com/api/resource'.

***

### requiresAuth

> **requiresAuth**: `boolean`

Defined in: [packages/core/src/shared-types.ts:50](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L50)

Indicates whether authentication is required for the request.
If true, the request will include authentication headers or tokens.
