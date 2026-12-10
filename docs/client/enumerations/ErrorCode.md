[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / ErrorCode

# Enumeration: ErrorCode

Defined in: packages/core/dist/index.d.ts:8

Enumeration of all possible error codes that can be thrown by the SDK.
These codes help identify the type and source of errors for better error handling.

A code that reaches an app from a newer or older SDK on the other side may not be in this
list: compare codes as strings and keep a default branch.

## Enumeration Members

### ALREADY\_INITIALIZED

> **ALREADY\_INITIALIZED**: `"ALREADY_INITIALIZED"`

Defined in: packages/core/dist/index.d.ts:25

***

### API\_ERROR

> **API\_ERROR**: `"API_ERROR"`

Defined in: packages/core/dist/index.d.ts:33

A Sitecore API answered a call with an HTTP error status. The API package raises it, as an `APIError`.

***

### EXECUTION\_ERROR

> **EXECUTION\_ERROR**: `"EXECUTION_ERROR"`

Defined in: packages/core/dist/index.d.ts:22

The other side failed while it handled the request.

***

### HANDSHAKE\_FAILED

> **HANDSHAKE\_FAILED**: `"HANDSHAKE_FAILED"`

Defined in: packages/core/dist/index.d.ts:12

No host answered the handshake, or the host refused it.

***

### IFRAME\_ERROR

> **IFRAME\_ERROR**: `"IFRAME_ERROR"`

Defined in: packages/core/dist/index.d.ts:31

The host could not load the app's iframe.

***

### INITIALIZATION\_ERROR

> **INITIALIZATION\_ERROR**: `"INITIALIZATION_ERROR"`

Defined in: packages/core/dist/index.d.ts:27

***

### INVALID\_ORIGIN

> **INVALID\_ORIGIN**: `"INVALID_ORIGIN"`

Defined in: packages/core/dist/index.d.ts:14

A message came from an origin other than the expected one.

***

### INVALID\_REQUEST

> **INVALID\_REQUEST**: `"INVALID_REQUEST"`

Defined in: packages/core/dist/index.d.ts:16

***

### INVALID\_STATE

> **INVALID\_STATE**: `"INVALID_STATE"`

Defined in: packages/core/dist/index.d.ts:23

***

### METHOD\_NOT\_FOUND

> **METHOD\_NOT\_FOUND**: `"METHOD_NOT_FOUND"`

Defined in: packages/core/dist/index.d.ts:18

The other side has no handler for the action.

***

### NOT\_CONNECTED

> **NOT\_CONNECTED**: `"NOT_CONNECTED"`

Defined in: packages/core/dist/index.d.ts:26

***

### NOT\_INITIALIZED

> **NOT\_INITIALIZED**: `"NOT_INITIALIZED"`

Defined in: packages/core/dist/index.d.ts:24

***

### NOT\_SUPPORTED

> **NOT\_SUPPORTED**: `"NOT_SUPPORTED"`

Defined in: packages/core/dist/index.d.ts:20

The other side knows the action but can't perform it, for example a host without the method it needs.

***

### TIMEOUT

> **TIMEOUT**: `"TIMEOUT"`

Defined in: packages/core/dist/index.d.ts:10

The other side did not answer a request in time.

***

### TOKEN\_ERROR

> **TOKEN\_ERROR**: `"TOKEN_ERROR"`

Defined in: packages/core/dist/index.d.ts:29

An access token could not be fetched.

***

### UNKNOWN\_ERROR

> **UNKNOWN\_ERROR**: `"UNKNOWN_ERROR"`

Defined in: packages/core/dist/index.d.ts:15
