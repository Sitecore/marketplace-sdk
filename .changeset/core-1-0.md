---
'@sitecore-marketplace-sdk/core': major
'@sitecore-marketplace-sdk/client': major
---

Core 1.0: the deprecated types are gone, and the context types only accept the fields they declare.

**Types (breaking at compile time)**

- Removed the deprecated names: `AllowedTouchpoints` (use `AllowedExtensionPoints`), `ApplicationTouchpointContext` and `ApplicationTouchpointMetaContext` (use `ApplicationExtensionPointContext` and `ApplicationExtensionPointMetaContext`), and the `resources` and `touchpoints` fields of `ApplicationContext` and `ApplicationRuntimeContext` (use `resourceAccess` and `extensionPoints`). Hosts still send the old fields, so an app that has not migrated keeps working until it is rebuilt.
- Removed `[key: string]: any` from `ApplicationContext`, `ApplicationRuntimeContext`, `ApplicationExtensionPointContext`, `ApplicationExtensionPointMetaContext`, `ApplicationResourceContext` and the permission types. A field the types don't declare, such as `ctx.resources` or a typo, is now a compile error instead of `any`.
- `MarketplaceAppTenantId` is now `marketplaceAppTenantId`, which is the name hosts send. The old name was always `undefined` at run time.
- `Permissions` is now `AppPermissions`; the old name hid the DOM `Permissions` type.
- `ApplicationContext` declares `developer`, which hosts already send.
- Removed exports nothing used: `MessageHandler`, `HandshakeResponse`, `IframeMetadata`, `BaseHostSchema`, `SecurityConfig`, `PortalSchema`, `AdditionalData`.

**Handshake: the app learns what the host can do**

- The client sends its handshake protocol (2) and its name and version, and reads the host's. `client.host` is `{ protocol, version, capabilities }`. A host on host-sdk 2.7 or earlier sends none of it and reads as `{ protocol: 1, version: undefined, capabilities: [] }`; such a host ignores the new fields.
- `client.supports('application.urlState')` says whether the host lists an action. On a host that lists its capabilities, calling an action it doesn't list fails at once with `NOT_SUPPORTED`, without a round trip, and `navbarItems` are only sent to a host that lists `host.setNavbarItems`.
- A host that reports protocol 2 without a list of capabilities is asked like an older host: nothing is refused locally.
- With an older host the client still asks, and reports "this host can't do that" as `NOT_SUPPORTED` too: when the host answers `METHOD_NOT_FOUND`, or `EXECUTION_ERROR` with "… method is not implemented".
- **Changed:** URL state on a host without it now fails with `NOT_SUPPORTED`. It was `METHOD_NOT_FOUND`.
- Core only completes a handshake on the answer to an init it sent, and fails with `HANDSHAKE_FAILED` when the host answers `success: false`.

**Errors that say what failed and what to do**

- Every `CoreError` of a known code has a `suggestion` and a `docsUrl`, and carries its `action` where one is known. An error from a host that sends neither gets the suggestion of its code and the action of the request.
- **Changed messages:** a request that gets no answer fails with `Request "pages.context" timed out after 30000 ms` (it was `Request timed out`, with the text in `details`), and `details` is now `{ action, timeoutMs }`. Match errors on `code`, not on the message.
- **Changed code:** a handshake nobody answers fails with `HANDSHAKE_FAILED`. It was `TIMEOUT`.
- `CoreError.timeout()` takes `{ action, timeoutMs }`, `CoreError.handshakeFailed()` takes `{ timeoutMs, reason }`, `CoreError.methodNotFound()` takes the action, and `CoreError.tokenError()` is new. The message of a `CoreError` is optional: each code has one.
- New `isCoreError(error)`, also exported by the client. It recognises an SDK error created by another bundled copy of core, where `instanceof CoreError` is `false`.
- Removed the error codes nothing ever raised: `CONNECTION_ERROR`, `SUBSCRIPTION_ERROR`, `HOST_NOT_READY` and `CLIENT_NOT_READY`.

**Logging: quiet by default**

- Core and the client log through one logger, exported by core as `createLogger`. By default they log warnings and errors only. `debug: true` in `ClientSDK.init()`, or in the core config, logs everything. In 0.x the client logged every request, and core every message, with their payloads.
- Answers to queries and mutations are logged at debug level only. They were logged at info level.
- New `logger` option: an object with `debug`, `info`, `warn` and `error` receives the lines instead of `console`. The `Logger` type is exported by core and by the client.
- A message that reaches a client before its handshake is answered is logged without its payload: an event as a warning, a request at debug level only. A host that checks the connection with a request, or a second client on the same page, no longer puts a warning in the console.
- Log lines of the client no longer start with `DEBUG:`, `INFO:`, `WARN:` or `ERROR:`.
