[**@sitecore-marketplace-sdk/api**](../README.md)

***

[@sitecore-marketplace-sdk/api](../README.md) / hostTransport

# Function: hostTransport()

> **hostTransport**(`client`): [`Transport`](../interfaces/Transport.md)

Defined in: [packages/api/src/transport/host.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/src/transport/host.ts#L49)

Sends API requests through the host the app runs in. The host adds the access token of the
signed-in user and the headers the Edge Platform needs, so the app handles neither.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`HostClient`](../interfaces/HostClient.md) | The connected `ClientSDK` of the app |

## Returns

[`Transport`](../interfaces/Transport.md)

## Example

```ts
import { hostTransport } from '@sitecore-marketplace-sdk/api';
import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';

const sites = createSitesClient(hostTransport(client));
```
