[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ContentDeleteContentErrors

# Type Alias: ContentDeleteContentErrors

> **ContentDeleteContentErrors** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6921](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6921)

## Properties

### 400

> **400**: `unknown`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6925](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6925)

Invalid request parameters, or Sitecore rejected the deletion.

***

### 401

> **401**: `unknown`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6929](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6929)

Missing or invalid authentication token.

***

### 403

> **403**: `unknown`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6933](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6933)

The caller does not have the Delete right on the content item. Nothing was changed.

***

### 404

> **404**: `unknown`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6937](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6937)

The content item was not found. Nothing was changed.

***

### 422

> **422**: [`HttpValidationError`](HttpValidationError.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6941](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6941)

Unprocessable entity

***

### 500

> **500**: `unknown`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:6945](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L6945)

An unexpected server error occurred, or Sitecore did not confirm the deletion.
