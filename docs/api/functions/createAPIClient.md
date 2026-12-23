[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / createAPIClient

# Function: createAPIClient()

> **createAPIClient**(`client`): [`APIClient`](../interfaces/APIClient.md)

Defined in: [packages/api/src/index.ts:20](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/index.ts#L20)

Creates the API client of an app that runs in a Sitecore host. Its calls go through the host,
which adds the access token of the signed-in user.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`HostClient`](../interfaces/HostClient.md) | The connected `ClientSDK` of the app |

## Returns

[`APIClient`](../interfaces/APIClient.md)

## Example

```ts
import { ClientSDK } from '@sitecore-marketplace-sdk/client';
import { createAPIClient } from '@sitecore-marketplace-sdk/api';

const client = await ClientSDK.init({ target: window.parent });
const api = createAPIClient(client);
const sites = await api.sites.listSites({ query: { sitecoreContextId } });
```
