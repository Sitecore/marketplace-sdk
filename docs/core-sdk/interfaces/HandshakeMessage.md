[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / HandshakeMessage

# Interface: HandshakeMessage

Defined in: [packages/core/src/types.ts:103](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L103)

Handshake message sent to initiate or respond to a handshake.

## Extends

- [`BaseMessage`](BaseMessage.md)

## Extended by

- [`HandshakeResponseMessage`](HandshakeResponseMessage.md)

## Properties

### event

> **event**: `string`

Defined in: [packages/core/src/types.ts:107](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L107)

The handshake event (e.g., "handshake:init")

***

### handshakeType

> **handshakeType**: `"request"` \| `"response"`

Defined in: [packages/core/src/types.ts:109](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L109)

Type of handshake (request or response)

***

### id

> **id**: `string`

Defined in: [packages/core/src/types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L91)

Unique identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`id`](BaseMessage.md#id)

***

### protocol?

> `optional` **protocol?**: `number`

Defined in: [packages/core/src/types.ts:115](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L115)

Handshake protocol of the sender. Missing means protocol 1.

***

### sdk?

> `optional` **sdk?**: [`SdkInfo`](SdkInfo.md)

Defined in: [packages/core/src/types.ts:117](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L117)

The sender's SDK name and version

***

### sdkType

> **sdkType**: `"host"` \| `"client"`

Defined in: [packages/core/src/types.ts:111](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L111)

Type of SDK (host or client)

***

### source?

> `optional` **source?**: `string`

Defined in: [packages/core/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L97)

Source identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`source`](BaseMessage.md#source)

***

### timestamp

> **timestamp**: `number`

Defined in: [packages/core/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L95)

Timestamp when the message was created

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`timestamp`](BaseMessage.md#timestamp)

***

### type

> **type**: `"handshake"`

Defined in: [packages/core/src/types.ts:105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L105)

Message type is always "handshake"

#### Overrides

[`BaseMessage`](BaseMessage.md).[`type`](BaseMessage.md#type)

***

### version

> **version**: `string`

Defined in: [packages/core/src/types.ts:113](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L113)

Version of the SDK for compatibility checking
