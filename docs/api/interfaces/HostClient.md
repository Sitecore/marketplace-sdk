[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / HostClient

# Interface: HostClient

Defined in: [packages/api/src/transport/host.ts:10](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/host.ts#L10)

What the host transport needs from the client SDK: `fetch()`, which sends a request through
the host. A `ClientSDK` of `@sitecore-marketplace-sdk/client` 1.0 or later has it.

## Methods

### fetch()

> **fetch**(`request`, `options?`): `Promise`\<`Response`\>

Defined in: [packages/api/src/transport/host.ts:16](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/host.ts#L16)

Sends the request through the host, which adds the access token of the user and forwards it
to the Edge Platform. Resolves with the response, whatever its HTTP status, and rejects with
a `CoreError` when the host does not answer.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `request` | `Request` |
| `options?` | \{ `timeoutMs?`: `number`; \} |
| `options.timeoutMs?` | `number` |

#### Returns

`Promise`\<`Response`\>
