[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / QueryOptions

# Interface: QueryOptions\<K\>

Defined in: [packages/client/src/types.ts:13](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L13)

Options of `client.query()`.

## Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* [`QueryKey`](../type-aliases/QueryKey.md) |

## Properties

### params?

> `optional` **params?**: [`QueryMap`](QueryMap.md)\[`K`\]\[`"params"`\]

Defined in: [packages/client/src/types.ts:15](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L15)

The parameters of the query, when it takes any

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [packages/client/src/types.ts:17](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L17)

How long to wait for the host's answer, in milliseconds, instead of the client's `timeout`
