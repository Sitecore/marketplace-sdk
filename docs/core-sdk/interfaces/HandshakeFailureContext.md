[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / HandshakeFailureContext

# Interface: HandshakeFailureContext

Defined in: [packages/core/src/errors.ts:174](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L174)

What [CoreError.handshakeFailed](../classes/CoreError.md#handshakefailed) knows about the handshake.

## Properties

### reason?

> `optional` **reason?**: `string`

Defined in: [packages/core/src/errors.ts:178](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L178)

Why the host refused the handshake, when it answered `success: false`

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [packages/core/src/errors.ts:176](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L176)

How long the client waited for an answer
