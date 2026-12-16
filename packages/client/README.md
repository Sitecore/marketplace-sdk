# Sitecore Marketplace SDK: client package

`@sitecore-marketplace-sdk/client` connects a Marketplace app to the Sitecore product that shows it, the host. The host loads the app in an [iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe), and the client talks to it with the browser's [postMessage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage). Every Marketplace app needs this package.

This README is for app developers. It describes client 1.0. To move an app from 0.x, read [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md); the codemod in that guide makes most of the changes.

## Prerequisites

- Node.js 22 or later, to build the app.
- A Marketplace app registered in the Sitecore Cloud Portal, so that a host can show it.

## Installation

```bash
npm install @sitecore-marketplace-sdk/client
```

Until 1.0 is released, `npm install` gives you 0.x. For the v1 preview, install `@sitecore-marketplace-sdk/client@next`.

## Connect to the host

```ts
import { ClientSDK } from '@sitecore-marketplace-sdk/client';

const client = await ClientSDK.init();
```

`ClientSDK.init()` connects to the host and resolves with the client. If no host answers, it rejects with [`HANDSHAKE_FAILED`](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md#HANDSHAKE_FAILED). Every option is optional; the table lists them.

| Option        | Default         | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `origin`      | `'sitecore'`    | The host the app may talk to. `'sitecore'` accepts a production Sitecore host, on `sitecorecloud.io` or `sitecorecloud.app`; it accepts a staging host, on `sitecore-staging.cloud`, only when `debug` is on or the app runs on `localhost`. A URL such as `'https://pages.sitecorecloud.io'` accepts only that host, an array accepts any of its entries, and `'self'` accepts the app's own origin, for a host that runs in the same page during development. |
| `target`      | `window.parent` | The window of the host.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `timeout`     | `30000`         | How long to wait for the host, in milliseconds: for the handshake, and for each request.                                                                                                                                                                                                                                                                                                                                                                        |
| `debug`       | `false`         | `true` logs every request, answer and event, with their payloads. `false` logs warnings and errors only.                                                                                                                                                                                                                                                                                                                                                        |
| `logger`      | `console`       | Receives the log lines. Any object with `debug`, `info`, `warn` and `error` methods.                                                                                                                                                                                                                                                                                                                                                                            |
| `navbarItems` | none            | The app's items for the top bar of the Cloud Portal. Sent once the client is connected.                                                                                                                                                                                                                                                                                                                                                                         |

- A second `ClientSDK.init()` with the same options resolves with the same client. So React StrictMode, which runs effects twice in development, still gets one connection. With other options it rejects with `ALREADY_INITIALIZED`. A `logger` or `target` is the same option only when it is the same object: create it once, outside the component.
- To add listeners before the first event can arrive, create the client first and connect it afterwards:

  ```ts
  const client = ClientSDK.create();
  client.on('pages.content.fieldsUpdated', refresh);
  await client.connect();
  ```

- `client.destroy()` ends the client: it removes every listener and rejects the requests that still wait for an answer. The client can't be used afterwards; the next `ClientSDK.init()` creates a new one.

## Talk to the host

What you want from the host decides how you call it. Features of the host have string keys: `query` reads them, `watch` follows them, and `mutate` changes them. Events have names, and `on` listens for them. Commands to the host are methods of the client. Sitecore REST APIs are not called through the client: use the [API package](#call-sitecore-apis).

| You want to                     | Use                        | Example                                                              |
| ------------------------------- | -------------------------- | -------------------------------------------------------------------- |
| Read something the host knows   | `client.query`, by key     | `await client.query('application.context')`                          |
| Follow a value the host updates | `client.watch`, by key     | `client.watch('pages.context', render)`                              |
| Change something in the host    | `client.mutate`, by key    | `await client.mutate('application.urlState', { params: { state } })` |
| Hear an event from the host     | `client.on`, by event name | `client.on('host.route', ({ route }) => navigate(route))`            |
| Tell the host to do something   | A method of the client     | `client.closeApp()`, `client.setRoute(path)`                         |

The `pages.*` keys and events talk to the Pages editor in the host. `api.pages` of the API package is the Pages REST API.

### Queries and mutations

`query` asks the host for a value once and resolves with it. `mutate` asks the host to change something and resolves with its answer. Both reject with a `CoreError` when the host can't answer; see [Errors](#errors). The table lists the keys.

| Key                    | `query` resolves with                                                                                    | `mutate`                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `application.context`  | The app, its installation and the resources it may access, with their context IDs (`ApplicationContext`) | —                                                                                                    |
| `host.state`           | The organization, the tenant and the signed-in user (`HostState`)                                        | —                                                                                                    |
| `site.context`         | The current site (`SiteContext`)                                                                         | —                                                                                                    |
| `pages.context`        | The site and the page open in Pages (`PagesContext`)                                                     | Asks Pages to open another page, language or version: `params: { itemId?, language?, itemVersion? }` |
| `pages.reloadCanvas`   | —                                                                                                        | Reloads the Pages canvas                                                                             |
| `application.urlState` | The app's state saved in the host URL                                                                    | Saves or clears it; see [Save view state in the URL](#save-view-state-in-the-url)                    |

```ts
const app = await client.query('application.context');
const contextId = app.resourceAccess?.[0]?.context.preview;

await client.mutate('pages.reloadCanvas');
```

Both take `timeoutMs`, which replaces the client's `timeout` for one call: `client.query('application.context', { timeoutMs: 60_000 })`.

### Events and watches

`on` listens for an event and returns a function that removes the listener. `watch` follows a value the host both answers and updates: the handler gets the current value, then each update, in order. Both also stop when an `AbortSignal` passed as `{ signal }` aborts. The table lists the events.

| Event                           | Sent when                                                                 | Payload                    |
| ------------------------------- | ------------------------------------------------------------------------- | -------------------------- |
| `pages.context`                 | The site or the page open in Pages changed                                | `PagesContext`             |
| `pages.content.fieldsUpdated`   | Fields of an item were saved in Pages                                     | `ContentFieldsUpdatedData` |
| `pages.content.layoutUpdated`   | The layout of an item was saved in Pages                                  | `ContentLayoutUpdatedData` |
| `pages.canvas.selectionChanged` | The user selected a component, field or placeholder in the Pages canvas   | `CanvasSelectionData`      |
| `host.route`                    | The user picked one of the app's top-bar items in the Cloud Portal        | `{ route }`                |

```ts
const off = client.on('pages.content.fieldsUpdated', ({ itemId, fields }) =>
  refresh(itemId, fields),
);

// pages.context is both a query and an event, so it can be watched
const stop = client.watch('pages.context', (context) => render(context.pageInfo));

// Later
off();
stop();
```

### Direct methods

A direct method asks the host to do one thing. Each one sends a host action, and the name of that action is its capability name: the name `client.supports()` takes, and the name the host lists and logs. The table lists each method with its capability name.

| Method                                | What it does                                                                                                            | Capability name                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `getValue()`                          | Reads the value of the Pages custom field the app edits, as a string                                                    | `pages.getValue`                                                        |
| `setValue(value, canvasReload?)`      | Sets the value of that field. `canvasReload: true` also reloads the canvas.                                             | `pages.setValue`                                                        |
| `getPageHTML()`                       | Reads the HTML of the page open in Pages                                                                                | `pages.getPageHTML`                                                     |
| `closeApp()`                          | Asks the host to close the app                                                                                          | `pages.closeApp`                                                        |
| `logout()`                            | Signs the user out of the host                                                                                          | `host.logout`                                                           |
| `openProfile()`                       | Opens the user's profile in the host                                                                                    | `host.openProfile`                                                      |
| `navigateToExternalUrl(url, newTab?)` | Opens a URL, in a new tab unless `newTab` is `false`                                                                    | `host.navigateTo.externalUrl`                                           |
| `fetch(request, { timeoutMs? })`      | Sends an HTTP request to a Sitecore API through the host. The API package uses it; apps normally don't.                 | `host.request`                                                          |
| `setRoute(path)`                      | Tells the host the app's current route, so a reload of the host page opens the app on the same screen. Returns nothing. | None: it sends the `client.route` event, which the host does not answer |

The `navbarItems` option is sent as `host.setNavbarItems`.

`getValue()`, `setValue()` and `getPageHTML()` read or change something, yet they are methods. `pages.reloadCanvas` is a command, yet it is a key. They keep their 0.x shape in 1.0, so that no app breaks over a name. New host features follow the rule above.

### What the host supports

`client.host` says what the host reported when it connected: `{ protocol, version, capabilities }`. `client.supports(action)` says whether the host lists an action, by its capability name: the key for a query or a mutation, such as `'application.urlState'`; `'<key>:mutation'` for the mutation of a key that also has a query, such as `'application.urlState:mutation'`; and the capability name of a direct method, such as `'pages.getValue'`.

```ts
if (client.supports('application.urlState')) {
  await client.mutate('application.urlState', { params: { state: { tab: 'seo' } } });
}
```

A host on host-sdk 2.8 or later lists its capabilities, and the client refuses an action the host doesn't list with `NOT_SUPPORTED`, without asking the host. A host on host-sdk 2.7 or earlier lists nothing: there `client.host` is `{ protocol: 1, version: undefined, capabilities: [] }` and `supports()` is always `false`, even for actions that work. In code that runs in those hosts too, call the action and handle `NOT_SUPPORTED`.

## Save view state in the URL

Use `application.urlState` to save a small piece of view state (filters, the selected item, a tab) in the host's URL, so that a reload or a shared link reopens the app in the same view. The host updates its URL without a reload or a new history entry, and keeps a separate state for each app instance.

```ts
import { UrlStateErrorReason, isCoreError } from '@sitecore-marketplace-sdk/client';

// Save, or pass `state: null` to clear
await client.mutate('application.urlState', { params: { state: { tab: 'seo' } } });

// Read: the saved state, or null
const { state } = await client.query('application.urlState');

try {
  await client.mutate('application.urlState', { params: { state: bigState } });
} catch (error) {
  const reason = isCoreError(error) ? (error.details as { reason?: string })?.reason : undefined;
  if (reason === UrlStateErrorReason.STATE_TOO_LARGE) {
    // Keep only IDs in the state and load the rest from your API.
  }
}
```

- The state must be a plain JSON object: up to 8 KB of JSON (1,024 characters encoded), nested at most 32 levels. Declare its type with `type`, not `interface`. A property set to `undefined` is left out, as `JSON.stringify` does.
- The state comes from a URL that anyone can edit, so validate it before using it, and never put secrets or personal data in it.
- The host's URL holds the state of every app instance on the page. When it's full, the host removes the state of other instances, starting with the least recently saved, so state saved earlier may be missing from a later link.
- Saving fails with `INVALID_REQUEST` and a `details.reason` of `NOT_PLAIN_OBJECT`, `NOT_SERIALIZABLE` or `STATE_TOO_LARGE`, with `INVALID_STATE` after the user switched organization or tenant on the page, and with `NOT_SUPPORTED` when the host doesn't support URL state or hasn't turned it on.

## Errors

Requests and direct methods reject with a `CoreError`. Its `code` says what kind of failure it is, `suggestion` says what to do, and `docsUrl` links to the code's section of the [error reference](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md). Use `isCoreError()` rather than `instanceof`: it also works when the app bundles two copies of the SDK.

```ts
import { ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/client';

try {
  const value = await client.getValue();
} catch (error) {
  if (isCoreError(error) && error.code === ErrorCode.NOT_SUPPORTED) {
    // Not in a Pages custom field
  } else {
    throw error;
  }
}
```

## Use it in React

A hook that connects once and shares the client is enough. `watch()` returns the function that stops it, which is what React expects from an effect.

```tsx
import { useEffect, useState } from 'react';
import { ClientSDK, type PagesContext } from '@sitecore-marketplace-sdk/client';

export function useMarketplaceClient() {
  const [client, setClient] = useState<ClientSDK>();
  const [error, setError] = useState<unknown>();
  useEffect(() => {
    let mounted = true;
    ClientSDK.init().then(
      (connected) => mounted && setClient(connected),
      (failure: unknown) => mounted && setError(failure),
    );
    return () => {
      mounted = false;
    };
  }, []);
  return { client, error };
}

export function PageTitle() {
  const { client, error } = useMarketplaceClient();
  const [context, setContext] = useState<PagesContext>();
  useEffect(() => client?.watch('pages.context', setContext), [client]);
  if (error) return <p>Could not connect to Sitecore.</p>;
  return <h1>{context?.pageInfo?.displayName}</h1>;
}
```

## See what the SDK does

By default the SDK logs warnings and errors only. Pass `debug: true` to log every request, answer and event, with their payloads. Leave it off in production: the payloads can contain user data. URL state is never logged.

```ts
const client = await ClientSDK.init({ debug: true });
```

To send the log lines somewhere other than the console, pass a `logger` with `debug`, `info`, `warn` and `error` methods. The `debug` switch still decides which lines it gets.

## Call Sitecore APIs

Install [`@sitecore-marketplace-sdk/api`](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/api/README.md) and create its client from this one. Its calls go through the host, which adds the signed-in user's access token.

```ts
import { createAPIClient } from '@sitecore-marketplace-sdk/api';

const api = createAPIClient(client);
const sites = await api.sites.listSites({ query: { sitecoreContextId: contextId } });
```

### React to the selection in the Pages canvas

Listen for `pages.canvas.selectionChanged` to know which component, field or placeholder the user selected in the XM Cloud page builder canvas. The event carries the page (`itemId`, `language`, `itemVersion`) and a `selection` that is `null` when nothing is selected.

```ts
const off = client.on('pages.canvas.selectionChanged', ({ itemId, selection }) => {
  if (!selection) {
    return; // Nothing selected
  }
  switch (selection.type) {
    case 'component':
      console.log('Component', selection.component.componentReferenceId, 'on page', itemId);
      break;
    case 'field':
      // `component` is null when the field is on the page item itself
      console.log('Field', selection.field.fieldId, 'of item', selection.field.itemId);
      break;
    case 'placeholder':
      // `component` is null for a top-level placeholder
      console.log('Placeholder', selection.placeholder.placeholderKey);
      break;
    default:
      break; // Ignore selection types added in later versions
  }
});
```

`CanvasSelectionData`, `CanvasSelection` and the per-type selection interfaces are exported by this package.

- `component.componentReferenceId` is the rendering's `uid` in presentation details (the rendering instance id). `component.datasourceId` is always a resolved item id or `null`, never a path or a `local:` reference.
- New `selection.type` values may be added later. Ignore types you don't recognize, and don't use exhaustive `never` checks on `type`.
- The event fires only on Pages versions that support canvas selection. On older versions it never fires.
- Pages sends the current selection when your app loads, but this is best effort: events aren't replayed. To not miss it, create the client with `ClientSDK.create()`, add the listener, then call `connect()`.

## Documentation

- [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md): the breaking changes of 1.0, step by step.
- [Versioning in 1.x](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/versioning.md): what a 1.x release may change.
- [Error reference](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md): every error code, its causes and the fix.
- The official [Marketplace developer documentation](https://doc.sitecore.com/mp/en/developers/marketplace/introduction-to-sitecore-marketplace.html) and [Marketplace SDK documentation](https://doc.sitecore.com/mp/en/developers/sdk/latest/sitecore-marketplace-sdk/sitecore-marketplace-sdk-for-javascript.html).

## License

This package is part of the Sitecore Marketplace SDK, licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in this package.
