[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / GenericResponseData

# Class: GenericResponseData

Defined in: [packages/core/src/shared-types.ts:53](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L53)

## Constructors

### Constructor

> **new GenericResponseData**(`status`, `statusText`, `headers`, `body`): `GenericResponseData`

Defined in: [packages/core/src/shared-types.ts:59](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L59)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `status` | `number` |
| `statusText` | `string` |
| `headers` | `Record`\<`string`, `string`\> |
| `body` | `ArrayBuffer` |

#### Returns

`GenericResponseData`

## Properties

### body

> **body**: `ArrayBuffer`

Defined in: [packages/core/src/shared-types.ts:57](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L57)

***

### headers

> **headers**: `Record`\<`string`, `string`\>

Defined in: [packages/core/src/shared-types.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L56)

***

### status

> **status**: `number`

Defined in: [packages/core/src/shared-types.ts:54](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L54)

***

### statusText

> **statusText**: `string`

Defined in: [packages/core/src/shared-types.ts:55](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L55)

## Methods

### arrayBuffer()

> **arrayBuffer**(): `Promise`\<`ArrayBuffer`\>

Defined in: [packages/core/src/shared-types.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L91)

Returns the body as an ArrayBuffer.

#### Returns

`Promise`\<`ArrayBuffer`\>

The raw binary data.

***

### blob()

> **blob**(): `Promise`\<`Blob`\>

Defined in: [packages/core/src/shared-types.ts:99](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L99)

Returns the body as a Blob.

#### Returns

`Promise`\<`Blob`\>

The Blob representation of the response body.

***

### json()

> **json**(): `Promise`\<`any`\>

Defined in: [packages/core/src/shared-types.ts:75](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L75)

Parses the body of the response as JSON.

#### Returns

`Promise`\<`any`\>

The parsed JSON object.

***

### text()

> **text**(): `Promise`\<`string`\>

Defined in: [packages/core/src/shared-types.ts:83](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L83)

Parses the body of the response as a string.

#### Returns

`Promise`\<`string`\>

The parsed text.
