[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / HostInfo

# Interface: HostInfo

Defined in: [packages/client/src/types.ts:53](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L53)

What the host reported in the handshake.

## Properties

### capabilities

> **capabilities**: `string`[]

Defined in: [packages/client/src/types.ts:65](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L65)

The actions the host supports, by wire name (see `ClientSDK.supports`). Empty when the host
did not send them: an empty list from a protocol-1 host says nothing about what works there.

***

### protocol

> **protocol**: `number`

Defined in: [packages/client/src/types.ts:58](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L58)

The handshake protocol of the host: 2 for hosts on host-sdk 2.8 or later, which send their
version and capabilities; 1 for older hosts, which send neither.

***

### version

> **version**: `string` \| `undefined`

Defined in: [packages/client/src/types.ts:60](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L60)

The version of the host's SDK, or `undefined` when the host did not send it
