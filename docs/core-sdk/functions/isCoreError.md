[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / isCoreError

# Function: isCoreError()

> **isCoreError**(`error`): `error is CoreError`

Defined in: [packages/core/src/errors.ts:327](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L327)

Whether a value is an SDK error. Unlike `instanceof CoreError`, it also recognises an error
created by another copy of core in the same page, which happens when two packages bundle
their own.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `error` | `unknown` |

## Returns

`error is CoreError`
