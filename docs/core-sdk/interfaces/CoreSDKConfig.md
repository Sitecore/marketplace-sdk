[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / CoreSDKConfig

# Interface: CoreSDKConfig

Defined in: [packages/core/src/types.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L7)

Configuration for the Core SDK.

## Properties

### allowedOrigins?

> `optional` **allowedOrigins?**: readonly `string`[]

Defined in: [packages/core/src/types.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L19)

Client only, used when `targetOrigin` is not set: the origins the host may have. An entry
with a scheme is one exact origin (`https://pages.sitecorecloud.io`); an entry without one is
a domain with all its subdomains (`sitecorecloud.io`). The origin of the host that answers
the handshake becomes the target origin. Default: `SITECORE_ORIGINS`, the production Sitecore
domains.

***

### debug?

> `optional` **debug?**: `boolean`

Defined in: [packages/core/src/types.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L31)

`true` logs everything, including the payload of every message. `false`, the default, logs
warnings and errors only.

***

### logger?

> `optional` **logger?**: [`Logger`](Logger.md)

Defined in: [packages/core/src/types.ts:33](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L33)

Receives core's log lines instead of `console`. The `debug` switch still applies.

***

### selfOrigin

> **selfOrigin**: `string`

Defined in: [packages/core/src/types.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L21)

The origin of the current window (usually window.location.origin)

***

### target?

> `optional` **target?**: `Window`

Defined in: [packages/core/src/types.ts:9](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L9)

The target window to communicate with (e.g., iframe.contentWindow)

***

### targetOrigin?

> `optional` **targetOrigin?**: `string`

Defined in: [packages/core/src/types.ts:11](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L11)

The origin of the target (e.g., "https://example.com")

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [packages/core/src/types.ts:26](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L26)

How long to wait for an answer, in milliseconds (default: 30000): for each request, and for
a client's handshake with its host.
