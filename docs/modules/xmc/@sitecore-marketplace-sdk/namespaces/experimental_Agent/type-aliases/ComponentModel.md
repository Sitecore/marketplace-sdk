[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / ComponentModel

# Type Alias: ComponentModel

> **ComponentModel** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1129](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1129)

ComponentModel

## Properties

### componentDetails?

> `optional` **componentDetails?**: [`ComponentDetailsModel`](ComponentDetailsModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1183](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1183)

Detailed information about the component item.

***

### componentId?

> `optional` **componentId?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1141](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1141)

Componentid

The unique identifier of the component rendering definition.

***

### componentName?

> `optional` **componentName?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1147](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1147)

Componentname

The internal name of the component.

***

### dataSource?

> `optional` **dataSource?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1153](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1153)

Datasource

The unique identifier of the datasource item used by the component, or null if not applicable.

***

### dataSourceItem?

> `optional` **dataSourceItem?**: [`DataSourceItemModel`](DataSourceItemModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1157](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1157)

The resolved datasource item, including its field values — the content this component displays. Null when the component has no datasource or it could not be resolved.

***

### deviceId?

> `optional` **deviceId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1173](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1173)

Deviceid

The unique identifier of the device definition for which the component is configured, or null if not device-specific.

***

### editable?

> `optional` **editable?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1189](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1189)

Editable

Whether the component is editable.

***

### id?

> `optional` **id?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1135](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1135)

Id

The unique identifier of the component instance.

***

### layoutId?

> `optional` **layoutId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1179](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1179)

Layoutid

The unique identifier of the layout definition in which the component is placed, or null if not applicable.

***

### parameters?

> `optional` **parameters?**: [`ComponentParametersModel`](ComponentParametersModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1167)

Parameters configured for the component.

***

### placeholder?

> `optional` **placeholder?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:1163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L1163)

Placeholder

The path of the placeholder where the component is placed, or null if not applicable.
