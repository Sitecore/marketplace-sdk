[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / NavBarItem

# Interface: NavBarItem

Defined in: [packages/client/src/sdk-types.ts:123](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L123)

One item of the app's menu in the top bar of the Cloud Portal.

## Properties

### icon?

> `optional` **icon?**: `string`

Defined in: [packages/client/src/sdk-types.ts:128](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L128)

The URL of the item's icon. It travels to the host as text, so it can't be a DOM element.

***

### label

> **label**: `string`

Defined in: [packages/client/src/sdk-types.ts:124](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L124)

***

### link?

> `optional` **link?**: `string`

Defined in: [packages/client/src/sdk-types.ts:126](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L126)

The app route the host sends back in the `host.route` event when the user picks the item

***

### subMenu?

> `optional` **subMenu?**: `NavBarItem`[]

Defined in: [packages/client/src/sdk-types.ts:129](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L129)
