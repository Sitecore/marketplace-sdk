[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / decodeHostUrlState

# Function: decodeHostUrlState()

> **decodeHostUrlState**(`raw`): `Promise`\<[`HostUrlStateMap`](../interfaces/HostUrlStateMap.md) \| `null`\>

Defined in: [packages/core/src/url-state.ts:167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/url-state.ts#L167)

Decodes the host map. Never throws. A state its app couldn't have saved (over the per-instance
JSON limit) is left out; the other states are kept.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `raw` | `string` \| `null` \| `undefined` |

## Returns

`Promise`\<[`HostUrlStateMap`](../interfaces/HostUrlStateMap.md) \| `null`\>

The map, or `null` for missing, malformed, oversized or tampered input
