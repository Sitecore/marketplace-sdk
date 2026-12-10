[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / CoreError

# Class: CoreError

Defined in: packages/core/dist/index.d.ts:88

Core error class that implements the SDKError interface.
Provides static factory methods for creating common error types.

Every error has a `code`, and a `suggestion` and a `docsUrl` for the codes this version knows.
Match on `code`, not on the message text.

## Example

```typescript
// Creating a timeout error
throw CoreError.timeout({ action: 'pages.context:query', timeoutMs: 30000 });

// Creating a method not found error
throw CoreError.methodNotFound('pages.context');
```

## Extends

- `Error`

## Implements

- `SDKError`

## Constructors

### Constructor

> **new CoreError**(`code`, `message?`, `details?`, `options?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:94

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `code` | [`ErrorCode`](../enumerations/ErrorCode.md) |
| `message?` | `string` |
| `details?` | `unknown` |
| `options?` | `CoreErrorOptions` |

#### Returns

`CoreError`

#### Overrides

`Error.constructor`

## Properties

### action?

> `optional` **action?**: `string`

Defined in: packages/core/dist/index.d.ts:92

The action the error belongs to, such as `pages.context`

#### Implementation of

`SDKError.action`

***

### cause?

> `optional` **cause?**: `unknown`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es2022.error.d.ts:24

#### Implementation of

`SDKError.cause`

#### Inherited from

`Error.cause`

***

### code

> **code**: [`ErrorCode`](../enumerations/ErrorCode.md)

Defined in: packages/core/dist/index.d.ts:89

#### Implementation of

`SDKError.code`

***

### details?

> `optional` **details?**: `unknown`

Defined in: packages/core/dist/index.d.ts:90

#### Implementation of

`SDKError.details`

***

### docsUrl?

> `optional` **docsUrl?**: `string`

Defined in: packages/core/dist/index.d.ts:93

A page that explains the error

#### Implementation of

`SDKError.docsUrl`

***

### message

> **message**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1075

#### Implementation of

`SDKError.message`

#### Inherited from

`Error.message`

***

### name

> **name**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1074

#### Implementation of

`SDKError.name`

#### Inherited from

`Error.name`

***

### stack?

> `optional` **stack?**: `string`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.es5.d.ts:1076

#### Implementation of

`SDKError.stack`

#### Inherited from

`Error.stack`

***

### suggestion?

> `optional` **suggestion?**: `string`

Defined in: packages/core/dist/index.d.ts:91

What the developer can do about the error

#### Implementation of

`SDKError.suggestion`

## Methods

### alreadyInitialized()

> `static` **alreadyInitialized**(): `CoreError`

Defined in: packages/core/dist/index.d.ts:118

Creates an already initialized error.

#### Returns

`CoreError`

***

### executionError()

> `static` **executionError**(`error`): `CoreError`

Defined in: packages/core/dist/index.d.ts:134

Creates an execution error.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `error` | `unknown` | The underlying error that caused the execution failure |

#### Returns

`CoreError`

***

### handshakeFailed()

> `static` **handshakeFailed**(`context?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:104

Creates a handshake failed error: no host answered, or the host refused.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context?` | `HandshakeFailureContext` | How long the client waited, or why the host refused |

#### Returns

`CoreError`

***

### invalidOrigin()

> `static` **invalidOrigin**(`origin`, `expected?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:110

Creates an invalid origin error.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `origin` | `string` | The invalid origin that was detected |
| `expected?` | `string` | The origin messages are accepted from, when one is set |

#### Returns

`CoreError`

***

### isError()

> `static` **isError**(`error`): `error is Error`

Defined in: node\_modules/.pnpm/typescript@6.0.3/node\_modules/typescript/lib/lib.esnext.error.d.ts:21

Indicates whether the argument provided is a built-in Error instance or not.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `error` | `unknown` |

#### Returns

`error is Error`

#### Inherited from

`Error.isError`

***

### methodNotFound()

> `static` **methodNotFound**(`action`): `CoreError`

Defined in: packages/core/dist/index.d.ts:123

Creates a method not found error: this side has no handler for the action.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | `string` | The action nobody handles, as it was requested |

#### Returns

`CoreError`

***

### notInitialized()

> `static` **notInitialized**(): `CoreError`

Defined in: packages/core/dist/index.d.ts:114

Creates a not initialized error.

#### Returns

`CoreError`

***

### notSupported()

> `static` **notSupported**(`action`, `suggestion?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:129

Creates a not supported error: the action exists, but this side can't perform it.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | `string` | The action that isn't supported, such as `pages.reloadCanvas` |
| `suggestion?` | `string` | Optional advice for the developer |

#### Returns

`CoreError`

***

### timeout()

> `static` **timeout**(`context?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:99

Creates a timeout error.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context?` | `TimeoutContext` | The action that got no answer, and how long the request waited |

#### Returns

`CoreError`

***

### tokenError()

> `static` **tokenError**(`cause?`): `CoreError`

Defined in: packages/core/dist/index.d.ts:139

Creates a token error: an access token could not be fetched.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `cause?` | `unknown` | What the token provider threw. It stays in `details` on this side. |

#### Returns

`CoreError`
