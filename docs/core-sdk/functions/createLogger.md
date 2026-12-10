[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / createLogger

# Function: createLogger()

> **createLogger**(`options?`): [`Logger`](../interfaces/Logger.md)

Defined in: [packages/core/src/logger.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/logger.ts#L31)

Creates the logger the SDK packages use. Core, the client SDK and the API package all log
through one of these, so a single `debug` switch controls them.

- `debug` and `info` lines are dropped unless `debug` is `true`.
- `warn` and `error` lines always go out.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`LoggerOptions`](../interfaces/LoggerOptions.md) |

## Returns

[`Logger`](../interfaces/Logger.md)
