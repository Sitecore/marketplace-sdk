[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / WatchOptions

# Interface: WatchOptions

Defined in: [packages/client/src/types.ts:41](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L41)

Options of `client.watch()`.

## Extends

- [`ListenerOptions`](ListenerOptions.md)

## Properties

### onError?

> `optional` **onError?**: (`error`) => `void`

Defined in: [packages/client/src/types.ts:47](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L47)

Called when the host could not be asked for the current value, for example with
`NOT_SUPPORTED` in a host that doesn't have it. Updates the host sends are still delivered.
Without it, the failure is logged as a warning.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `error` | `Error` |

#### Returns

`void`

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [packages/client/src/types.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L35)

Removes the listener when the signal aborts, like the function `on()` returns

#### Inherited from

[`ListenerOptions`](ListenerOptions.md).[`signal`](ListenerOptions.md#signal)
