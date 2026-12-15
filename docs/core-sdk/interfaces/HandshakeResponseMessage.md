[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / HandshakeResponseMessage

# Interface: HandshakeResponseMessage

Defined in: [packages/core/src/types.ts:123](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L123)

Handshake response message sent by the host to the client.

## Extends

- [`HandshakeMessage`](HandshakeMessage.md)

## Properties

### capabilities?

> `optional` **capabilities?**: `string`[]

Defined in: [packages/core/src/types.ts:129](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L129)

The wire actions the host supports (see [PeerInfo.capabilities](PeerInfo.md#capabilities))

***

### error?

> `optional` **error?**: `object`

Defined in: [packages/core/src/types.ts:131](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L131)

Error information if the handshake failed

#### code

> **code**: `string`

Error code

#### message

> **message**: `string`

Error message

***

### event

> **event**: `string`

Defined in: [packages/core/src/types.ts:107](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L107)

The handshake event (e.g., "handshake:init")

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`event`](HandshakeMessage.md#event)

***

### handshakeType

> **handshakeType**: `"response"`

Defined in: [packages/core/src/types.ts:125](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L125)

Handshake type is always response for this message

#### Overrides

[`HandshakeMessage`](HandshakeMessage.md).[`handshakeType`](HandshakeMessage.md#handshaketype)

***

### id

> **id**: `string`

Defined in: [packages/core/src/types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L91)

Unique identifier for the message

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`id`](HandshakeMessage.md#id)

***

### protocol?

> `optional` **protocol?**: `number`

Defined in: [packages/core/src/types.ts:115](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L115)

Handshake protocol of the sender. Missing means protocol 1.

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`protocol`](HandshakeMessage.md#protocol)

***

### sdk?

> `optional` **sdk?**: [`SdkInfo`](SdkInfo.md)

Defined in: [packages/core/src/types.ts:117](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L117)

The sender's SDK name and version

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`sdk`](HandshakeMessage.md#sdk)

***

### sdkType

> **sdkType**: `"host"` \| `"client"`

Defined in: [packages/core/src/types.ts:111](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L111)

Type of SDK (host or client)

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`sdkType`](HandshakeMessage.md#sdktype)

***

### source?

> `optional` **source?**: `string`

Defined in: [packages/core/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L97)

Source identifier for the message

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`source`](HandshakeMessage.md#source)

***

### success

> **success**: `boolean`

Defined in: [packages/core/src/types.ts:127](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L127)

Indicates whether the handshake was successful

***

### timestamp

> **timestamp**: `number`

Defined in: [packages/core/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L95)

Timestamp when the message was created

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`timestamp`](HandshakeMessage.md#timestamp)

***

### type

> **type**: `"handshake"`

Defined in: [packages/core/src/types.ts:105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L105)

Message type is always "handshake"

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`type`](HandshakeMessage.md#type)

***

### version

> **version**: `string`

Defined in: [packages/core/src/types.ts:113](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L113)

Version of the SDK for compatibility checking

#### Inherited from

[`HandshakeMessage`](HandshakeMessage.md).[`version`](HandshakeMessage.md#version)
