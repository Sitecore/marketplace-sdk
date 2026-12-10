[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / HandshakeConfig

# Interface: HandshakeConfig

Defined in: [packages/core/src/types.ts:66](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L66)

Configuration for the handshake process.

## Properties

### capabilities?

> `optional` **capabilities?**: `string`[]

Defined in: [packages/core/src/types.ts:83](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L83)

Host only: the wire actions it supports (see [PeerInfo.capabilities](PeerInfo.md#capabilities)), sent in the handshake response when set

***

### protocol?

> `optional` **protocol?**: `number`

Defined in: [packages/core/src/types.ts:79](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L79)

Handshake protocol this side speaks, usually [PROTOCOL\_VERSION](../variables/PROTOCOL_VERSION.md). Sent only when set,
so the other side counts an SDK that leaves it unset as protocol 1.

***

### sdk?

> `optional` **sdk?**: [`SdkInfo`](SdkInfo.md)

Defined in: [packages/core/src/types.ts:81](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L81)

This side's SDK name and version, sent in the handshake when set

***

### selfOrigin

> **selfOrigin**: `string`

Defined in: [packages/core/src/types.ts:72](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L72)

The origin of the current window (usually window.location.origin)

***

### targetOrigin?

> `optional` **targetOrigin?**: `string`

Defined in: [packages/core/src/types.ts:70](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L70)

The origin of the target (e.g., "https://example.com")

***

### type

> **type**: `"host"` \| `"client"`

Defined in: [packages/core/src/types.ts:68](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L68)

Indicates whether this is the host or client side

***

### version

> **version**: `string`

Defined in: [packages/core/src/types.ts:74](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L74)

Version of the SDK for compatibility checking
