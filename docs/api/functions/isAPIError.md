[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / isAPIError

# Function: isAPIError()

> **isAPIError**(`error`): `error is APIError`

Defined in: [packages/api/src/errors.ts:130](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/errors.ts#L130)

Whether a value is an [APIError](../classes/APIError.md). Unlike `instanceof APIError`, it also recognises one
created by another copy of the package in the same page or process.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `error` | `unknown` |

## Returns

`error is APIError`
