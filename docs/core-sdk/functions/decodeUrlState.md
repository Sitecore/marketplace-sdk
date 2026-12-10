[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / decodeUrlState

# Function: decodeUrlState()

> **decodeUrlState**(`raw`): `Promise`\<[`JsonObject`](../type-aliases/JsonObject.md) \| `null`\>

Defined in: [packages/core/src/url-state.ts:115](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/url-state.ts#L115)

Decodes one app instance's state. Never throws.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `raw` | `string` \| `null` \| `undefined` |

## Returns

`Promise`\<[`JsonObject`](../type-aliases/JsonObject.md) \| `null`\>

The state, or `null` for missing, malformed, oversized or tampered input
