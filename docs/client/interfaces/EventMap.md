[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / EventMap

# Interface: EventMap

Defined in: packages/core/dist/index.d.ts:716

The events a host sends to an app, keyed by wire name, with each one's payload. Host and
client SDKs type `emit()` and `on()` with it. Wire names never change.

## Properties

### host.route

> **host.route**: [`HostRouteEventData`](HostRouteEventData.md)

Defined in: packages/core/dist/index.d.ts:724

The user picked one of the app's top-bar menu items in the Portal shell

***

### pages.content.fieldsUpdated

> **pages.content.fieldsUpdated**: [`ContentFieldsUpdatedData`](ContentFieldsUpdatedData.md)

Defined in: packages/core/dist/index.d.ts:720

Fields of an item were saved in Pages

***

### pages.content.layoutUpdated

> **pages.content.layoutUpdated**: [`ContentLayoutUpdatedData`](ContentLayoutUpdatedData.md)

Defined in: packages/core/dist/index.d.ts:722

The layout of an item was saved in Pages

***

### pages.context

> **pages.context**: [`PagesContext`](PagesContext.md)

Defined in: packages/core/dist/index.d.ts:718

The open site and page in Pages changed
