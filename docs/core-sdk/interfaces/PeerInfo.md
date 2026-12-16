[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / PeerInfo

# Interface: PeerInfo

Defined in: [packages/core/src/types.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L49)

What the other side reported in its handshake.

## Properties

### capabilities

> **capabilities**: `string`[]

Defined in: [packages/core/src/types.ts:60](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L60)

Sent by hosts only: the wire actions this host supports, named without `:query` or
`:mutation`. A key with both a query and a mutation lists the mutation as `<key>:mutation`
(`pages.context` and `pages.context:mutation`). Empty for clients and for hosts that sent
none, which is every host on protocol 1.

***

### protocol

> **protocol**: `number`

Defined in: [packages/core/src/types.ts:51](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L51)

Handshake protocol of the other side: 1 when it sent none (SDKs from before handshake v2)

***

### sdk?

> `optional` **sdk?**: [`SdkInfo`](SdkInfo.md)

Defined in: [packages/core/src/types.ts:53](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L53)

The other side's SDK, when it sent it
