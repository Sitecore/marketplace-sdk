[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / ClientSDKInitConfig

# Type Alias: ClientSDKInitConfig

> **ClientSDKInitConfig** = `object`

Defined in: [packages/client/src/types.ts:71](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L71)

The options of `ClientSDK.init()` and `ClientSDK.create()`. All are optional.

## Properties

### debug?

> `optional` **debug?**: `boolean`

Defined in: [packages/client/src/types.ts:93](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L93)

`true` logs everything the SDK does, including requests and their answers. `false`, the
default, logs warnings and errors only.

***

### logger?

> `optional` **logger?**: [`Logger`](../interfaces/Logger.md)

Defined in: [packages/client/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L95)

Receives the SDK's log lines instead of `console`. The `debug` switch still applies.

***

### navbarItems?

> `optional` **navbarItems?**: [`NavbarItemsProps`](../interfaces/NavbarItemsProps.md)

Defined in: [packages/client/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L97)

The app's items for the top bar of a host that has one. Sent once the client is connected.

***

### origin?

> `optional` **origin?**: `"sitecore"` \| `"self"` \| `string` & `object` \| readonly `string`[]

Defined in: [packages/client/src/types.ts:81](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L81)

The host this app may talk to:
- `'sitecore'`, the default: a Sitecore host in production, on `sitecorecloud.io` or
  `sitecorecloud.app`. Sitecore's staging domain, `sitecore-staging.cloud`, is accepted too
  when `debug` is on or the app itself runs on `localhost`.
- A URL, such as `'https://pages.sitecorecloud.io'`: only that host.
- An array of URLs: any of those hosts. `'sitecore'` can be one of the entries.
- `'self'`: the app's own origin, for a host that runs in the same page during development.

***

### target?

> `optional` **target?**: `Window`

Defined in: [packages/client/src/types.ts:83](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L83)

The window of the host. Default: `window.parent`.

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [packages/client/src/types.ts:88](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L88)

How long to wait for the host, in milliseconds: for each request, and for the handshake.
Default: 30000.
