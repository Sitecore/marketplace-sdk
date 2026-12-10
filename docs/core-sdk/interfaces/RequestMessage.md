[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / RequestMessage

# Interface: RequestMessage\<T\>

Defined in: [packages/core/src/types.ts:142](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L142)

Request message sent to perform an action.

## Extends

- [`BaseMessage`](BaseMessage.md)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `unknown` |

## Properties

### action

> **action**: `string`

Defined in: [packages/core/src/types.ts:162](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L162)

The action to perform, by its wire name. The client SDK names actions in two ways:

- `client.query(key)` and `client.mutate(key)` send the key with a suffix, `<key>:query` or
  `<key>:mutation`: `application.context:query`, `pages.reloadCanvas:mutation`.
- A direct method sends its action without a suffix: `pages.getValue`, `pages.setValue`,
  `pages.getPageHTML`, `pages.closeApp`, `host.logout`, `host.openProfile`,
  `host.navigateTo.externalUrl`, `host.request` (`client.fetch()`) and
  `host.setNavbarItems` (the `navbarItems` option).

These are the names client 0.x sends too. Hosts on host-sdk 2.x accept both forms, because
core's request router looks up a handler for the action as sent, then for the action
without its `:query` or `:mutation` suffix. So a host registers a handler under the key, or under
the action of a direct method, and its capabilities use the same names (see
[PeerInfo.capabilities](PeerInfo.md#capabilities)). The names don't change: hosts and apps that are already
deployed depend on them.

***

### id

> **id**: `string`

Defined in: [packages/core/src/types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L91)

Unique identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`id`](BaseMessage.md#id)

***

### payload?

> `optional` **payload?**: `T`

Defined in: [packages/core/src/types.ts:164](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L164)

Optional payload data for the request

***

### source?

> `optional` **source?**: `string`

Defined in: [packages/core/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L97)

Source identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`source`](BaseMessage.md#source)

***

### timestamp

> **timestamp**: `number`

Defined in: [packages/core/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L95)

Timestamp when the message was created

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`timestamp`](BaseMessage.md#timestamp)

***

### type

> **type**: `"request"`

Defined in: [packages/core/src/types.ts:144](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L144)

Message type is always "request"

#### Overrides

[`BaseMessage`](BaseMessage.md).[`type`](BaseMessage.md#type)
