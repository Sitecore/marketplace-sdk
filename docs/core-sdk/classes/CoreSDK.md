[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / CoreSDK

# Class: CoreSDK

Defined in: [packages/core/src/index.ts:27](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L27)

Core SDK for managing communication between host and client applications.
Provides a high-level API for bidirectional communication through postMessage.

Features:

- Type-safe messaging
- Request/response pattern
- Event pub/sub system
- Secure handshake protocol
- Origin validation

## Examples

```typescript
const hostSdk = new CoreSDK({
  target: iframe.contentWindow!,
  targetOrigin: 'https://marketplace-app.example.com',
  selfOrigin: window.location.origin,
});

hostSdk.initialize({
  type: 'host',
  targetOrigin: 'https://marketplace-app.example.com',
  selfOrigin: window.location.origin,
  version: '1',
});

await hostSdk.connect();

hostSdk.onRequest<{ id: string }, { id: string; name: string }>('catalog:get-item', async ({ id }) => {
  return { id, name: 'Example Item' };
});
```

```typescript
const clientSdk = new CoreSDK({
  target: window.parent,
  targetOrigin: 'https://host.example.com',
  selfOrigin: window.location.origin,
});

clientSdk.initialize({
  type: 'client',
  targetOrigin: 'https://host.example.com',
  selfOrigin: window.location.origin,
  version: '1',
});

await clientSdk.connect();

const item = await clientSdk.request<{ id: string }, { id: string; name: string }>('catalog:get-item', {
  id: 'sku_123',
});

clientSdk.emit('catalog:item-selected', item);
```

## Constructors

### Constructor

> **new CoreSDK**(`config`): `CoreSDK`

Defined in: [packages/core/src/index.ts:38](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L38)

Creates a new instance of the Core SDK.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | [`CoreSDKConfig`](../interfaces/CoreSDKConfig.md) | Configuration options for the SDK Note: If no target is provided in the config, the SDK will be initialized in "listener mode" where it can receive messages but cannot send them until a target is set using setTarget(). |

#### Returns

`CoreSDK`

## Methods

### connect()

> **connect**(): `Promise`\<`void`\>

Defined in: [packages/core/src/index.ts:73](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L73)

Connects the SDK by performing the handshake with the other side.
For the client, this sends the handshake init message.
For the host, this completes the connection once a handshake init message is received and responded to.

#### Returns

`Promise`\<`void`\>

Promise that resolves when the connection is established

#### Throws

If already initialized

***

### destroy()

> **destroy**(): `void`

Defined in: [packages/core/src/index.ts:154](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L154)

Cleans up resources and removes event listeners.
The SDK instance cannot be used after calling this method.

#### Returns

`void`

***

### emit()

> **emit**\<`T`\>(`event`, `payload`): `void`

Defined in: [packages/core/src/index.ts:127](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L127)

Emits an event to the other side.

#### Type Parameters

| Type Parameter |
| ------ |
| `T` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `string` | Event name |
| `payload` | `T` | Data to send with the event |

#### Returns

`void`

#### Throws

If not initialized

***

### getPeer()

> **getPeer**(): [`PeerInfo`](../interfaces/PeerInfo.md) \| `null`

Defined in: [packages/core/src/index.ts:97](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L97)

What the other side sent in the last completed handshake: its protocol, SDK and, for a host,
its capabilities. `null` before the first handshake.

#### Returns

[`PeerInfo`](../interfaces/PeerInfo.md) \| `null`

***

### initialize()

> **initialize**(`config`): `void`

Defined in: [packages/core/src/index.ts:50](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L50)

Initializes the SDK with basic configuration. This method sets up event listeners
but doesn't perform the handshake yet. For the host, this allows listening for
handshake messages before the iframe is fully loaded.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | [`HandshakeConfig`](../interfaces/HandshakeConfig.md) | Handshake configuration |

#### Returns

`void`

#### Throws

If already initialized or handshake fails

***

### isConnected()

> **isConnected**(): `boolean`

Defined in: [packages/core/src/index.ts:81](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L81)

Checks if the SDK is connected.

#### Returns

`boolean`

True if connected, false otherwise

***

### isInListenerMode()

> **isInListenerMode**(): `boolean`

Defined in: [packages/core/src/index.ts:89](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L89)

Checks if the SDK is in listener mode (no target set yet).

#### Returns

`boolean`

True if in listener mode, false otherwise

***

### on()

> **on**\<`T`\>(`event`, `handler`): () => `void`

Defined in: [packages/core/src/index.ts:137](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L137)

Subscribes to events from the other side.

#### Type Parameters

| Type Parameter |
| ------ |
| `T` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `string` | Event name to listen for |
| `handler` | (`data`) => `void` | Callback to handle the event data |

#### Returns

Function to unsubscribe from the event

() => `void`

***

### onHandshake()

> **onHandshake**(`handler`): () => `void`

Defined in: [packages/core/src/index.ts:106](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L106)

Calls `handler` each time a handshake completes, with what the other side sent. A host sees
one call per handshake it answers, including a new one after the app reloads in its iframe.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `handler` | (`peer`) => `void` |

#### Returns

Function that removes the handler

() => `void`

***

### onRequest()

> **onRequest**\<`T`, `R`\>(`action`, `handler`): `void`

Defined in: [packages/core/src/index.ts:146](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L146)

Registers a request handler for incoming requests.

#### Type Parameters

| Type Parameter |
| ------ |
| `T` |
| `R` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | `string` | The action to register the handler for |
| `handler` | (`payload`) => `R` \| `Promise`\<`R`\> | The handler function to register |

#### Returns

`void`

***

### request()

> **request**\<`T`, `R`\>(`action`, `payload?`, `options?`): `Promise`\<`R`\>

Defined in: [packages/core/src/index.ts:117](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L117)

Sends a request to the other side and waits for a response.

#### Type Parameters

| Type Parameter |
| ------ |
| `T` |
| `R` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | `string` | The action to perform |
| `payload?` | `T` | Optional data to send with the request |
| `options?` | \{ `timeoutMs?`: `number`; \} | - |
| `options.timeoutMs?` | `number` | - |

#### Returns

`Promise`\<`R`\>

Promise that resolves with the response data

#### Throws

If not initialized or request fails

***

### setTarget()

> **setTarget**(`target`): `void`

Defined in: [packages/core/src/index.ts:61](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/index.ts#L61)

Sets or updates the target window for communication.
This is useful for host applications that need to establish the iframe
target after the SDK is already initialized.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `Window` | The target window to communicate with (typically iframe.contentWindow) |

#### Returns

`void`
