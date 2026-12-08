---
'@sitecore-marketplace-sdk/core': minor
'@sitecore-marketplace-sdk/client': patch
---

Additive wire support for the next host SDK minor. Nothing changes unless the SDK using core opts in.

- **Handshake fields.** `HandshakeConfig` takes optional `protocol`, `sdk` and, for hosts, `capabilities`. Core sends each one only when it is set, so an SDK that sets none sends the same handshake as before. `PROTOCOL_VERSION` is 2. `CoreSDK.getPeer()` returns what the other side sent (`protocol` is 1 when it sent none), and `CoreSDK.onHandshake()` is called each time a handshake completes, including a new one after an app reloads in its iframe.
- **Errors.** New `ErrorCode.NOT_SUPPORTED` and `CoreError.notSupported(action, suggestion?)`. `CoreError` takes optional `suggestion`, `action` and `docsUrl`. When a request handler throws a `CoreError`, its string `suggestion` and `action` now reach the requester, and the requester's `CoreError` carries them. A request with no handler gets `METHOD_NOT_FOUND` with the `action`.
- **Events.** `EventMap` and `EventName` type the four events hosts send: `pages.context`, `pages.content.fieldsUpdated`, `pages.content.layoutUpdated` and `host.route` (new `HostRouteEventData`). `PagesContext`, `PagesContextSiteInfo`, `PagesContextPageInfo` and `PageInfoPageVersion` move to core; the client still exports `PagesContext` and `PagesContextSiteInfo`.
- **Upgrading the client.** Client 0.5.2 needs core 0.6.0 and pins it exactly. If your app lists `@sitecore-marketplace-sdk/core` in its dependencies, or pins it in `overrides` or `resolutions`, set it to 0.6.0 or remove it, and import `CoreError`, `ErrorCode` and `PagesContext` from the client. With an older core next to the client, the app's TypeScript build fails on `PagesContext` (or, with `skipLibCheck`, `PagesContext` becomes `any`), and `instanceof CoreError` is false for errors the client throws.
- **Logging.** `CoreSDKConfig.debug`: `false` limits core to warnings and errors, `true` logs everything. Left unset, core logs as before.
