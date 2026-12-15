[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / ResponseMessage

# Interface: ResponseMessage\<T\>

Defined in: [packages/core/src/types.ts:170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L170)

Response message sent in reply to a request.

## Extends

- [`BaseMessage`](BaseMessage.md)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `unknown` |

## Properties

### data?

> `optional` **data?**: `T`

Defined in: [packages/core/src/types.ts:176](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L176)

Response data if the request was successful

***

### error?

> `optional` **error?**: `object`

Defined in: [packages/core/src/types.ts:178](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L178)

Error information if the request failed

#### action?

> `optional` **action?**: `string`

The action the error belongs to

#### code

> **code**: [`ErrorCode`](../enumerations/ErrorCode.md)

Error code

#### details?

> `optional` **details?**: `unknown`

Optional additional details about the error

#### message

> **message**: `string`

Error message

#### suggestion?

> `optional` **suggestion?**: `string`

What the developer can do about the error

***

### id

> **id**: `string`

Defined in: [packages/core/src/types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L91)

Unique identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`id`](BaseMessage.md#id)

***

### source?

> `optional` **source?**: `string`

Defined in: [packages/core/src/types.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L97)

Source identifier for the message

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`source`](BaseMessage.md#source)

***

### success

> **success**: `boolean`

Defined in: [packages/core/src/types.ts:174](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L174)

Indicates whether the request was successful

***

### timestamp

> **timestamp**: `number`

Defined in: [packages/core/src/types.ts:95](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L95)

Timestamp when the message was created

#### Inherited from

[`BaseMessage`](BaseMessage.md).[`timestamp`](BaseMessage.md#timestamp)

***

### type

> **type**: `"response"`

Defined in: [packages/core/src/types.ts:172](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts#L172)

Message type is always "response"

#### Overrides

[`BaseMessage`](BaseMessage.md).[`type`](BaseMessage.md#type)
