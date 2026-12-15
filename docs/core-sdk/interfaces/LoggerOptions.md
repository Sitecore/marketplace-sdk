[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / LoggerOptions

# Interface: LoggerOptions

Defined in: [packages/core/src/logger.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/logger.ts#L14)

The logging options every SDK entry point takes.

## Properties

### debug?

> `optional` **debug?**: `boolean`

Defined in: [packages/core/src/logger.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/logger.ts#L19)

`true` logs everything, including the payload of every message. `false`, the default, logs
warnings and errors only.

***

### logger?

> `optional` **logger?**: [`Logger`](Logger.md)

Defined in: [packages/core/src/logger.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/logger.ts#L21)

Receives the log lines instead of `console`. The `debug` switch still applies.
