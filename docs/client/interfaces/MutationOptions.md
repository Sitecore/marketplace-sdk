[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / MutationOptions

# Interface: MutationOptions\<K\>

Defined in: [packages/client/src/types.ts:23](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L23)

Options of `client.mutate()`.

## Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* [`MutationKey`](../type-aliases/MutationKey.md) |

## Properties

### params?

> `optional` **params?**: [`MutationMap`](MutationMap.md)\[`K`\]\[`"params"`\]

Defined in: [packages/client/src/types.ts:25](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L25)

The parameters of the mutation, when it takes any

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [packages/client/src/types.ts:27](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/types.ts#L27)

How long to wait for the host's answer, in milliseconds, instead of the client's `timeout`
