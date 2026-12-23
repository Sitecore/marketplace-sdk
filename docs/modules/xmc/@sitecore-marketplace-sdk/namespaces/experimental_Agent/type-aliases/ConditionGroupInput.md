[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ConditionGroupInput

# Type Alias: ConditionGroupInput

> **ConditionGroupInput** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1356](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1356)

ConditionGroupInput

Represents a group of conditions with a union type

## Properties

### conditions

> **conditions**: [`ConditionInput`](ConditionInput.md)[]

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1368](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1368)

Conditions

A list of conditions in this group.

***

### union\_type?

> `optional` **union\_type?**: `"AND"` \| `"OR"` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1362](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1362)

Union Type

The union type for combining conditions within the group. Either 'AND' or 'OR'. The first group should not have a union type.
