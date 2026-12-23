[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / Transport

# Interface: Transport

Defined in: [packages/api/src/transport/types.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L19)

How the requests of an API client reach the Sitecore APIs. The package has two:
`hostTransport(client)` sends them through the host the app runs in, and
`httpTransport(options)` sends them straight to the Edge Platform with the app's own token.
Every API client works with either, and the calls look the same.

## Properties

### baseUrl

> `readonly` **baseUrl**: `string`

Defined in: [packages/api/src/transport/types.ts:23](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L23)

The origin the path of each API is appended to, without a trailing slash.

## Methods

### send()

> **send**(`request`, `call`): `Promise`\<`Response`\>

Defined in: [packages/api/src/transport/types.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/types.ts#L28)

Sends one request and resolves with the response, whatever its HTTP status. When no response
arrives, it rejects with a `CoreError`: `TIMEOUT` when the time limit of the call ran out.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `request` | `Request` |
| `call` | [`TransportCall`](TransportCall.md) |

#### Returns

`Promise`\<`Response`\>
