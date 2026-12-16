[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / SDKError

# Interface: SDKError

Defined in: [packages/core/src/errors.ts:144](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L144)

Interface for SDK errors that includes an error code and optional details.
All errors thrown by the SDK will implement this interface.

## Extends

- `Error`

## Properties

### action?

> `optional` **action?**: `string`

Defined in: [packages/core/src/errors.ts:150](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L150)

The action the error belongs to, such as `pages.context`

***

### cause?

> `optional` **cause?**: `unknown`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es2022.error.d.ts:24

#### Inherited from

`Error.cause`

***

### code

> **code**: [`ErrorCode`](../enumerations/ErrorCode.md)

Defined in: [packages/core/src/errors.ts:145](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L145)

***

### details?

> `optional` **details?**: `unknown`

Defined in: [packages/core/src/errors.ts:146](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L146)

***

### docsUrl?

> `optional` **docsUrl?**: `string`

Defined in: [packages/core/src/errors.ts:152](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L152)

A page that explains the error

***

### message

> **message**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1075

#### Inherited from

`Error.message`

***

### name

> **name**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1074

#### Inherited from

`Error.name`

***

### stack?

> `optional` **stack?**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1076

#### Inherited from

`Error.stack`

***

### suggestion?

> `optional` **suggestion?**: `string`

Defined in: [packages/core/src/errors.ts:148](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L148)

What the developer can do about the error
