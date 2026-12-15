[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / ClientSDK

# Class: ClientSDK

Defined in: [packages/client/src/client.ts:59](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L59)

## Constructors

### Constructor

> **new ClientSDK**(`options?`): `ClientSDK`

Defined in: [packages/client/src/client.ts:84](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L84)

Creates a client that is not connected yet. `ClientSDK.create()` does the same; most apps
call `ClientSDK.init()`, which also connects.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`ClientSDKInitConfig`](../type-aliases/ClientSDKInitConfig.md) |

#### Returns

`ClientSDK`

#### Throws

`INVALID_ORIGIN` when `origin` is not a URL, or can never be accepted

## Accessors

### host

#### Get Signature

> **get** **host**(): [`HostInfo`](../interfaces/HostInfo.md)

Defined in: [packages/client/src/client.ts:230](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L230)

What the host reported in the handshake. A host on host-sdk 2.7 or earlier reports nothing:
`{ protocol: 1, version: undefined, capabilities: [] }`.

##### Returns

[`HostInfo`](../interfaces/HostInfo.md)

## Methods

### closeApp()

> **closeApp**(): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:685](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L685)

Requests the host application to close the app.

#### Returns

`Promise`\<`void`\>

A Promise that resolves when the operation is complete.

***

### connect()

> **connect**(): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:188](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L188)

Connects the client to the host: the handshake, then the top-bar items if there are any.
`ClientSDK.init()` calls it. Calling it again returns the same promise.

A client that could not connect stops listening and can't be used; create a new one.

#### Returns

`Promise`\<`void`\>

A Promise that resolves once the client is connected

#### Throws

`HANDSHAKE_FAILED` when no host answers within `timeout`

***

### destroy()

> **destroy**(): `void`

Defined in: [packages/client/src/client.ts:710](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L710)

Ends this client. Call it when the app is done with the client, for example when it unmounts.

It removes every listener that `on()` and `watch()` added and stops listening to the host. A
request that still waits for its answer, and a `connect()` that still waits for the host,
reject with `NOT_CONNECTED`.

The client can't be used afterwards: its methods fail with `NOT_CONNECTED`. The next
`ClientSDK.init()` creates a new client. Calling `destroy()` again does nothing.

#### Returns

`void`

***

### fetch()

> **fetch**(`request`, `options?`): `Promise`\<`Response`\>

Defined in: [packages/client/src/client.ts:577](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L577)

Sends an HTTP request to a Sitecore API through the host, and resolves with the response.

This is the transport of the API package (`@sitecore-marketplace-sdk/api`); apps normally call
its typed methods instead. The host adds the user's access token and forwards the request
through the Sitecore edge proxy. It forwards to Sitecore APIs only: the path, query and hash of
the request's URL are sent, and its origin is not, so the request can't reach another server.

Like the browser's `fetch`, it resolves with the response for every HTTP status, 4xx and 5xx
included: check `response.ok`. The host reads the whole body before it answers, so a
streamed response arrives complete.

On the wire this is the `host.request` action, which is also its capability name:
`client.supports('host.request')`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | `Request` | The request. Its method, headers and body are sent with the path of its URL. |
| `options?` | \{ `timeoutMs?`: `number`; \} | - |
| `options.timeoutMs?` | `number` | How long to wait for the host's answer, instead of the client's `timeout` |

#### Returns

`Promise`\<`Response`\>

The response of the API

#### Throws

When the host can't send the request or does not answer: `NOT_SUPPORTED`
in a host that can't call APIs for apps, `TIMEOUT`, or the host's own error

#### Example

```typescript
const response = await client.fetch(
  new Request('https://edge-platform.sitecorecloud.io/v1/sites?sitecoreContextId=' + contextId),
);
if (response.ok) render(await response.json());
```

***

### getPageHTML()

> **getPageHTML**(): `Promise`\<`string`\>

Defined in: [packages/client/src/client.ts:667](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L667)

Requests the current page HTML from the host application.

#### Returns

`Promise`\<`string`\>

A Promise resolving to the page HTML returned by the host.

***

### getValue()

> **getValue**(): `Promise`\<`string`\>

Defined in: [packages/client/src/client.ts:659](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L659)

Requests the current value of the custom field from the host application.

#### Returns

`Promise`\<`string`\>

A Promise resolving to the value returned by the host.

***

### logout()

> **logout**(): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:608](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L608)

#### Returns

`Promise`\<`void`\>

***

### mutate()

> **mutate**\<`K`\>(`key`, `mutationOptions?`): `Promise`\<[`MutationMap`](../interfaces/MutationMap.md)\[`K`\]\[`"response"`\]\>

Defined in: [packages/client/src/client.ts:395](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L395)

Asks the host to change something, and resolves with its answer.

#### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof [`MutationMap`](../interfaces/MutationMap.md) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `key` | `K` | The mutation key identifying the resource (e.g. 'pages.context', 'application.urlState') |
| `mutationOptions?` | [`MutationOptions`](../interfaces/MutationOptions.md)\<`K`\> | - |

#### Returns

`Promise`\<[`MutationMap`](../interfaces/MutationMap.md)\[`K`\]\[`"response"`\]\>

The host's answer

#### Throws

When the host can't perform the change or fails

#### Example

```typescript
await client.mutate('application.urlState', { params: { state: { tab: 'seo' } } });
```

***

### navigateToExternalUrl()

> **navigateToExternalUrl**(`url`, `newTab?`): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:616](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L616)

#### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `url` | `string` | `undefined` |
| `newTab` | `boolean` | `true` |

#### Returns

`Promise`\<`void`\>

***

### on()

> **on**\<`E`\>(`event`, `handler`, `options?`): () => `void`

Defined in: [packages/client/src/client.ts:438](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L438)

Listens for an event the host sends. The events and their payloads are in `EventMap`.

A listener can be added before the client is connected. Each call adds a listener of its
own, also for a handler that is already listening.

#### Type Parameters

| Type Parameter |
| ------ |
| `E` *extends* keyof [`EventMap`](../interfaces/EventMap.md) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `E` | The event's name, such as `'pages.content.fieldsUpdated'` or `'host.route'` |
| `handler` | (`data`) => `void` | Called with the payload each time the host sends the event |
| `options?` | [`ListenerOptions`](../interfaces/ListenerOptions.md) | - |

#### Returns

A function that removes the listener. Calling it again does nothing.

() => `void`

#### Example

```typescript
const off = client.on('pages.content.fieldsUpdated', ({ itemId, fields }) => refresh(itemId, fields));
// Later:
off();
```

***

### openProfile()

> **openProfile**(): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:612](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L612)

#### Returns

`Promise`\<`void`\>

***

### query()

> **query**\<`K`\>(`key`, `queryOptions?`): `Promise`\<[`QueryMap`](../interfaces/QueryMap.md)\[`K`\]\[`"response"`\]\>

Defined in: [packages/client/src/client.ts:355](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L355)

Asks the host for a value, once, and resolves with it. To follow a value the host updates,
use `watch()`.

#### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof [`QueryMap`](../interfaces/QueryMap.md) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `key` | `K` | The query key identifying the resource (e.g. 'host.state', 'application.context') |
| `queryOptions?` | [`QueryOptions`](../interfaces/QueryOptions.md)\<`K`\> | - |

#### Returns

`Promise`\<[`QueryMap`](../interfaces/QueryMap.md)\[`K`\]\[`"response"`\]\>

The host's answer

#### Throws

When the host can't answer or fails. `code` says which; an action the
host does not have is `NOT_SUPPORTED`.

#### Example

```typescript
try {
  const app = await client.query('application.context');
} catch (error) {
  if (isCoreError(error)) showError(error.message, error.suggestion);
}
```

***

### setRoute()

> **setRoute**(`path`): `void`

Defined in: [packages/client/src/client.ts:646](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L646)

Tells the host the app's current route, so the host can keep it in its own URL: a reload of
the host page, or a link someone shares, then opens the app on the same screen.

Call it whenever the app's route changes. The host saves the route at the `standalone` and
`xmc:fullscreen` extension points and ignores it at the others. Nothing is answered, so the
call returns at once. It does not navigate, and it is not what `on('host.route')` listens for:
that event is the host asking the app to show a route.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `path` | `string` | The app's route, such as `'/reports/42?tab=seo'`: path, query and hash |

#### Returns

`void`

#### Throws

`INVALID_REQUEST` for an empty path, `NOT_CONNECTED` before the client
is connected

#### Example

```typescript
// React Router: keep the host URL in step with the app's route
useEffect(() => client.setRoute(location.pathname + location.search + location.hash), [location]);
```

***

### setValue()

> **setValue**(`value`, `canvasReload?`): `Promise`\<`void`\>

Defined in: [packages/client/src/client.ts:677](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L677)

Sets a value in the host application.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `string` | The value to set. |
| `canvasReload?` | `boolean` | Optional flag to trigger canvas reload in the host. |

#### Returns

`Promise`\<`void`\>

A Promise that resolves when the operation is complete.

***

### supports()

> **supports**(`action`): `boolean`

Defined in: [packages/client/src/client.ts:255](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L255)

Whether the host lists an action in its capabilities, by the action's wire name: the key for
a query (`'application.urlState'`, `'pages.context'`), `'<key>:mutation'` for the mutation of
a key that also has a query (`'pages.context:mutation'`), and the action a direct method
sends (`'pages.getValue'` for `getValue()`).

A host on protocol 1 lists nothing, so this is `false` there even for actions that work:
call the action and handle `NOT_SUPPORTED` instead.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `action` | `string` |

#### Returns

`boolean`

#### Example

```typescript
if (client.supports('application.urlState')) {
  await client.mutate('application.urlState', { params: { state } });
}
```

***

### watch()

> **watch**\<`K`\>(`key`, `handler`, `options?`): () => `void`

Defined in: [packages/client/src/client.ts:469](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L469)

Follows a value the host both answers and updates: `handler` gets the current value, then
each update, in order.

It listens first and asks second, so no update is missed in between. An answer that arrives
after an update is dropped: the update is the newer value. Asking is also what gives the app
the current value in a host that sent an update before the app was connected and does not
send it again (host-sdk 2.7 and earlier).

A watch can start before the client is connected; it asks once the handshake completes.

#### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* `"pages.context"` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `key` | `K` | What to follow. Only `'pages.context'` is both a query and an event today. |
| `handler` | (`value`) => `void` | Called with the current value, then with each update |
| `options` | [`WatchOptions`](../interfaces/WatchOptions.md) | - |

#### Returns

A function that stops the watch. Calling it again does nothing.

() => `void`

#### Example

```typescript
const stop = client.watch('pages.context', (context) => render(context.pageInfo));
// React: useEffect(() => client.watch('pages.context', setContext), [client]);
```

***

### create()

> `static` **create**(`options?`): `ClientSDK`

Defined in: [packages/client/src/client.ts:121](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L121)

Creates a client without connecting it, for an app that wants its listeners in place before
the first event can arrive. Call `connect()` afterwards.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`ClientSDKInitConfig`](../type-aliases/ClientSDKInitConfig.md) |

#### Returns

`ClientSDK`

#### Example

```typescript
const client = ClientSDK.create();
client.on('pages.content.fieldsUpdated', onFields);
client.watch('pages.context', render);
await client.connect();
```

***

### init()

> `static` **init**(`options?`): `Promise`\<`ClientSDK`\>

Defined in: [packages/client/src/client.ts:147](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/client.ts#L147)

Creates a client, connects it to the host and resolves with it.

Without `origin` the client accepts a production Sitecore host. See `ClientSDKInitConfig` for
the other options.

A second call with the same options resolves with the same client, also while the first call
is still connecting, so an app that initializes twice (React StrictMode mounts twice in
development) gets one connection. A call with other options rejects with
`ALREADY_INITIALIZED`: call `destroy()` on the first client before that, or use
`ClientSDK.create()` for a second client.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`ClientSDKInitConfig`](../type-aliases/ClientSDKInitConfig.md) |

#### Returns

`Promise`\<`ClientSDK`\>

A Promise that resolves with the connected client

#### Throws

`HANDSHAKE_FAILED` when no host answers within `timeout`

#### Example

```typescript
const client = await ClientSDK.init();
// Stricter: only this host
const client = await ClientSDK.init({ origin: 'https://pages.sitecorecloud.io' });
```
