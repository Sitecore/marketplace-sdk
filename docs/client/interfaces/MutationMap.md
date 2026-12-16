[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / MutationMap

# Interface: MutationMap

Defined in: [packages/client/src/sdk-types.ts:188](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L188)

## Properties

### application.urlState

> **application.urlState**: `object`

Defined in: [packages/client/src/sdk-types.ts:201](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L201)

Saves this app instance's state in the host URL. `state: null` clears it.
Resolves once the host has stored the value.

#### params

> **params**: [`UrlStateSetPayload`](UrlStateSetPayload.md)

#### response

> **response**: [`UrlStateSetResponse`](UrlStateSetResponse.md)

***

### pages.context

> **pages.context**: `object`

Defined in: [packages/client/src/sdk-types.ts:193](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L193)

#### params

> **params**: `PagesContextParams`

#### response

> **response**: `void`

***

### pages.reloadCanvas

> **pages.reloadCanvas**: `object`

Defined in: [packages/client/src/sdk-types.ts:189](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L189)

#### params

> **params**: `void`

#### response

> **response**: `void`
