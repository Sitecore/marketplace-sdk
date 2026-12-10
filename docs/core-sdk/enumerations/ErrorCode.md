[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / ErrorCode

# Enumeration: ErrorCode

Defined in: [packages/core/src/errors.ts:8](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L8)

Enumeration of all possible error codes that can be thrown by the SDK.
These codes help identify the type and source of errors for better error handling.

A code that reaches an app from a newer or older SDK on the other side may not be in this
list: compare codes as strings and keep a default branch.

## Enumeration Members

### ALREADY\_INITIALIZED

> **ALREADY\_INITIALIZED**: `"ALREADY_INITIALIZED"`

Defined in: [packages/core/src/errors.ts:32](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L32)

***

### API\_ERROR

> **API\_ERROR**: `"API_ERROR"`

Defined in: [packages/core/src/errors.ts:44](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L44)

A Sitecore API answered a call with an HTTP error status. The API package raises it, as an `APIError`.

***

### EXECUTION\_ERROR

> **EXECUTION\_ERROR**: `"EXECUTION_ERROR"`

Defined in: [packages/core/src/errors.ts:25](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L25)

The other side failed while it handled the request.

***

### HANDSHAKE\_FAILED

> **HANDSHAKE\_FAILED**: `"HANDSHAKE_FAILED"`

Defined in: [packages/core/src/errors.ts:13](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L13)

No host answered the handshake, or the host refused it.

***

### IFRAME\_ERROR

> **IFRAME\_ERROR**: `"IFRAME_ERROR"`

Defined in: [packages/core/src/errors.ts:40](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L40)

The host could not load the app's iframe.

***

### INITIALIZATION\_ERROR

> **INITIALIZATION\_ERROR**: `"INITIALIZATION_ERROR"`

Defined in: [packages/core/src/errors.ts:34](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L34)

***

### INVALID\_ORIGIN

> **INVALID\_ORIGIN**: `"INVALID_ORIGIN"`

Defined in: [packages/core/src/errors.ts:15](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L15)

A message came from an origin other than the expected one.

***

### INVALID\_REQUEST

> **INVALID\_REQUEST**: `"INVALID_REQUEST"`

Defined in: [packages/core/src/errors.ts:19](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L19)

***

### INVALID\_STATE

> **INVALID\_STATE**: `"INVALID_STATE"`

Defined in: [packages/core/src/errors.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L28)

***

### METHOD\_NOT\_FOUND

> **METHOD\_NOT\_FOUND**: `"METHOD_NOT_FOUND"`

Defined in: [packages/core/src/errors.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L21)

The other side has no handler for the action.

***

### NOT\_CONNECTED

> **NOT\_CONNECTED**: `"NOT_CONNECTED"`

Defined in: [packages/core/src/errors.ts:33](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L33)

***

### NOT\_INITIALIZED

> **NOT\_INITIALIZED**: `"NOT_INITIALIZED"`

Defined in: [packages/core/src/errors.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L31)

***

### NOT\_SUPPORTED

> **NOT\_SUPPORTED**: `"NOT_SUPPORTED"`

Defined in: [packages/core/src/errors.ts:23](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L23)

The other side knows the action but can't perform it, for example a host without the method it needs.

***

### TIMEOUT

> **TIMEOUT**: `"TIMEOUT"`

Defined in: [packages/core/src/errors.ts:11](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L11)

The other side did not answer a request in time.

***

### TOKEN\_ERROR

> **TOKEN\_ERROR**: `"TOKEN_ERROR"`

Defined in: [packages/core/src/errors.ts:38](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L38)

An access token could not be fetched.

***

### UNKNOWN\_ERROR

> **UNKNOWN\_ERROR**: `"UNKNOWN_ERROR"`

Defined in: [packages/core/src/errors.ts:16](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/errors.ts#L16)
