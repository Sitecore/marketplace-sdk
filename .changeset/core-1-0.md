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
