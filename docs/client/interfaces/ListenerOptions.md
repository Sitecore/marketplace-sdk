[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / ListenerOptions

# Interface: ListenerOptions

Defined in: [packages/client/src/types.ts:33](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L33)

Options of `client.on()`.

## Extended by

- [`WatchOptions`](WatchOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [packages/client/src/types.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L35)

Removes the listener when the signal aborts, like the function `on()` returns
