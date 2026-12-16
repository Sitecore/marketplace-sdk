[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / EventMap

# Interface: EventMap

Defined in: [packages/core/src/shared-types.ts:402](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L402)

The events a host sends to an app, keyed by wire name, with each one's payload. Host and
client SDKs type `emit()` and `on()` with it. Wire names never change.

## Properties

### host.route

> **host.route**: [`HostRouteEventData`](HostRouteEventData.md)

Defined in: [packages/core/src/shared-types.ts:410](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L410)

The user picked one of the app's top-bar menu items in the Portal shell

***

### pages.content.fieldsUpdated

> **pages.content.fieldsUpdated**: [`ContentFieldsUpdatedData`](ContentFieldsUpdatedData.md)

Defined in: [packages/core/src/shared-types.ts:406](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L406)

Fields of an item were saved in Pages

***

### pages.content.layoutUpdated

> **pages.content.layoutUpdated**: [`ContentLayoutUpdatedData`](ContentLayoutUpdatedData.md)

Defined in: [packages/core/src/shared-types.ts:408](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L408)

The layout of an item was saved in Pages

***

### pages.context

> **pages.context**: [`PagesContext`](PagesContext.md)

Defined in: [packages/core/src/shared-types.ts:404](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L404)

The open site and page in Pages changed
