[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / QueryMap

# Interface: QueryMap

Defined in: [packages/client/src/sdk-types.ts:161](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L161)

## Properties

### application.context

> **application.context**: `object`

Defined in: [packages/client/src/sdk-types.ts:171](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L171)

#### params

> **params**: `void`

#### response

> **response**: [`ApplicationContext`](ApplicationContext.md)

***

### application.urlState

> **application.urlState**: `object`

Defined in: [packages/client/src/sdk-types.ts:182](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L182)

Current URL state of this app instance, or `null`. Always asks the host for its latest value.

#### params

> **params**: `void`

#### response

> **response**: [`UrlStateGetResponse`](UrlStateGetResponse.md)

***

### host.state

> **host.state**: `object`

Defined in: [packages/client/src/sdk-types.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L163)

The host's own information: the organization, the tenant and the signed-in user.

#### params

> **params**: `void`

#### response

> **response**: [`HostState`](../type-aliases/HostState.md)

***

### pages.context

> **pages.context**: `object`

Defined in: [packages/client/src/sdk-types.ts:167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L167)

#### params

> **params**: `void`

#### response

> **response**: [`PagesContext`](PagesContext.md)

***

### site.context

> **site.context**: `object`

Defined in: [packages/client/src/sdk-types.ts:175](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L175)

#### params

> **params**: `void`

#### response

> **response**: [`SiteContext`](SiteContext.md)
