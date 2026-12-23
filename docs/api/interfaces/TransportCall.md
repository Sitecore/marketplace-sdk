[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / TransportCall

# Interface: TransportCall

Defined in: [packages/api/src/transport/types.ts:4](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L4)

What a transport is told about the request it sends.

## Properties

### operation

> **operation**: `string`

Defined in: [packages/api/src/transport/types.ts:6](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L6)

The operation the request belongs to, such as `sites.listSites`.

***

### stream

> **stream**: `boolean`

Defined in: [packages/api/src/transport/types.ts:10](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L10)

`true` when the caller reads the response as a stream (`parseAs: 'stream'`).

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [packages/api/src/transport/types.ts:8](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L8)

How long this call may take, in milliseconds, when the caller set a limit of its own.
