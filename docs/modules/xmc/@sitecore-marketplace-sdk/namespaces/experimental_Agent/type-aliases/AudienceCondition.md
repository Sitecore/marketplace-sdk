[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / AudienceCondition

# Type Alias: AudienceCondition

> **AudienceCondition** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:392](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L392)

AudienceCondition

## Properties

### field?

> `optional` **field?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:404](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L404)

Field

The field name within the data source to evaluate.

***

### mapKey?

> `optional` **mapKey?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:410](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L410)

Mapkey

The key used when the source field is a map or a dictionary, to access a specific entry.

***

### operator?

> `optional` **operator?**: [`ConditionOperator`](ConditionOperator.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:414](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L414)

The operator to apply when evaluating the condition such as EQUALS, NOT_EQUALS, GREATER_THAN, LESS_THAN.

***

### params?

> `optional` **params?**: `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:452](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L452)

Params

The key-value parameter overrides supplied to the audience template at evaluation time.

#### Index Signature

\[`key`: `string`\]: `string`

***

### scope?

> `optional` **scope?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:432](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L432)

Scope

The optional count scope for nested array count conditions. Supported values: total, session.

***

### source?

> `optional` **source?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:398](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L398)

Source

The data source identifier. For example, CDP, SESSION, ORDER.

***

### templateId?

> `optional` **templateId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:446](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L446)

Templateid

The friendly ID of the audience template that defines the condition logic.

***

### unionType?

> `optional` **unionType?**: [`UnionType`](UnionType.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:440](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L440)

The logical operator either AND or OR combining this condition with the others in its group. This determines how the conditions are evaluated together.

***

### unit?

> `optional` **unit?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:426](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L426)

Unit

The time unit used with temporal operators, such as DAYS or HOURS.

***

### value?

> `optional` **value?**: `unknown` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:420](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L420)

Value

The value to compare against. This can be a string, number, boolean, array, or null depending on the operator.

***

### with?

> `optional` **with?**: [`AudienceGroup`](AudienceGroup.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:436](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L436)

The nested audience group to evaluate within this condition.
