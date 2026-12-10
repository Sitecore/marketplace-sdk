[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / HostState

# Type Alias: HostState\<E\>

> **HostState**\<`E`\> = [`HostStateMap`](../interfaces/HostStateMap.md)\[`` `${E}` ``\]

Defined in: [packages/client/src/sdk-types.ts:116](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L116)

What `client.query('host.state')` answers. An app that knows where it runs names the extension
point: `HostState<AllowedExtensionPoints.xmcPagesContextPanel>`, or
`HostState<'xmc:pages:contextpanel'>`, is `PagesHostState`. Without one it is the state of any
extension point.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `E` *extends* [`AllowedExtensionPoints`](../enumerations/AllowedExtensionPoints.md) \| `` `${AllowedExtensionPoints}` `` | [`AllowedExtensionPoints`](../enumerations/AllowedExtensionPoints.md) |
