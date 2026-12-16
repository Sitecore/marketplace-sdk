[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / EventMessage

# Interface: EventMessage\<T\>

Defined in: [packages/core/src/types.ts:195](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L195)

Event message sent to notify about an event.

## Extends

- [`BaseMessage`](BaseMessage.md)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `unknown` |

## Properties

### event

> **event**: `string`

Defined in: [packages/core/src/types.ts:199](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L199)

The event name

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

Defined in: [packages/core/src/types.ts:201](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L201)

Optional payload data for the event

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

> **type**: `"event"`

Defined in: [packages/core/src/types.ts:197](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L197)

Message type is always "event"

#### Overrides

[`BaseMessage`](BaseMessage.md).[`type`](BaseMessage.md#type)
