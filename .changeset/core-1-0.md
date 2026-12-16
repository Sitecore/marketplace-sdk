---
'@sitecore-marketplace-sdk/core': major
'@sitecore-marketplace-sdk/client': major
---

Core 1.0: the deprecated types are gone, and the context types only accept the fields they declare. The steps to move an app are in [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md).

**Types (breaking at compile time)**

- Removed the deprecated names: `AllowedTouchpoints` (use `AllowedExtensionPoints`), `ApplicationTouchpointContext` and `ApplicationTouchpointMetaContext` (use `ApplicationExtensionPointContext` and `ApplicationExtensionPointMetaContext`), and the `resources` and `touchpoints` fields of `ApplicationContext` and `ApplicationRuntimeContext` (use `resourceAccess` and `extensionPoints`). Hosts still send the old fields, so an app that has not migrated keeps working until it is rebuilt.
- Removed `[key: string]: any` from `ApplicationContext`, `ApplicationRuntimeContext`, `ApplicationExtensionPointContext`, `ApplicationExtensionPointMetaContext`, `ApplicationResourceContext` and the permission types. A field the types don't declare, such as `ctx.resources` or a typo, is now a compile error instead of `any`.
- `MarketplaceAppTenantId` is now `marketplaceAppTenantId`, which is the name hosts send. The old name was always `undefined` at run time.
- `Permissions` is now `AppPermissions`; the old name hid the DOM `Permissions` type.
- `ApplicationContext` declares `developer`, which hosts already send.
- Fields that hosts send as `null` when they are empty are typed `| null`: `iconUrl`, `state`, `marketplaceAppTenantId` and `developer` of the application context, and `route` of an extension point. A check such as `ctx.state !== undefined` is true for `null`, so use `ctx.state != null` or `?.`. Nothing changes at run time.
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

**Start-up, teardown and hardening**

- **Timing:** the handshake waits for the configured `timeout` (30 seconds by default) and then fails with `HANDSHAKE_FAILED`. It gave up after a fixed 22 seconds, whatever the `timeout`. The init is still sent again every 4 seconds until a host answers. An app that sets a short `timeout` now also has a short handshake.
- `CoreSDK.destroy()` rejects the requests that still wait for an answer, and a `connect()` that still waits for the host, with `NOT_CONNECTED` ("SDK destroyed"). Before, those promises never settled, and a handshake in progress kept sending inits. `ClientSDK.destroy()` calls it.
- A handshake that failed stays failed: a late answer from the host no longer connects a client whose `ClientSDK.init()` has already rejected, and that client stops listening.
- Messages are accepted from `https:` origins only, plus `http:` for a page on the same machine (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`), which is how apps and hosts run during development. `http://x.sitecorecloud.io` used to pass the default allow-list. An `origin` that can never be accepted now fails at initialization with `INVALID_ORIGIN`.
- A window message that is `null` or not an object is ignored. It used to throw inside the SDK's listener.
- Core's bundles are minified.
