[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / TimeoutContext

# Interface: TimeoutContext

Defined in: [packages/core/src/errors.ts:166](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L166)

What [CoreError.timeout](../classes/CoreError.md#timeout) knows about the request.

## Properties

### action?

> `optional` **action?**: `string`

Defined in: [packages/core/src/errors.ts:168](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L168)

The action that got no answer, such as `pages.context:query`

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [packages/core/src/errors.ts:170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L170)

How long the request waited
