[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / BaseMessage

# Interface: BaseMessage

Defined in: [packages/core/src/types.ts:89](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L89)

Base message interface for all message types.

## Extended by

- [`HandshakeMessage`](HandshakeMessage.md)
- [`RequestMessage`](RequestMessage.md)
- [`ResponseMessage`](ResponseMessage.md)
- [`EventMessage`](EventMessage.md)

## Properties

### id

> **id**: `string`

Defined in: [packages/core/src/types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L91)

Unique identifier for the message

***

### source?

> `optional` **source?**: `string`

Defined in: [packages/core/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L97)

Source identifier for the message

***

### timestamp

> **timestamp**: `number`

Defined in: [packages/core/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L95)

Timestamp when the message was created

***

### type

> **type**: `"request"` \| `"response"` \| `"event"` \| `"handshake"`

Defined in: [packages/core/src/types.ts:93](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L93)

Message type ("request", "response", "event", or "handshake")
