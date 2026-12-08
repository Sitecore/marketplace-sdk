---
'@sitecore-marketplace-sdk/client': major
---

Client 1.0: one way to hear from the host, requests that return data and throw, a safe default for `origin`, and types that match what hosts send. The steps to move an app are in [Migrating to v1](../docs/migrating-to-v1.md).

**Hearing from the host: `on()` and `watch()`**

- New `client.on(event, handler, { signal? })` listens for an event the host sends: `pages.context`, `pages.content.fieldsUpdated`, `pages.content.layoutUpdated` or `host.route`. The event names and their payloads are typed by `EventMap`; another name is a compile error. It returns a function that removes the listener, and that function can be called more than once.
- New `client.watch(key, handler, { signal?, onError? })` follows a value the host both answers and updates. Today that is `pages.context`. The handler gets the current value, then each update, in order. It listens first and asks second, and drops an answer that arrives after an update. It returns a function that stops the watch.
- **Removed:** `client.subscribe()`. Use `client.on()`.
- **Removed:** `client.query(key, { subscribe, onSuccess, onError })`. Use `client.watch()` for `pages.context`. `host.state` can still be read with `client.query('host.state')`; no host sends updates for it.
- **Removed:** the `events` option of `ClientSDK.init()` (`onPageContextUpdate`, `onRouteUpdate`). After `init`, use `client.on('pages.context', …)` for the updates only, as `onPageContextUpdate` got them, or `client.watch('pages.context', …)` to also get the current value; and `client.on('host.route', ({ route }) => …)`.
- **Removed types:** `SubscribeOptions`, `SubscribeMap`, `SubscribeKey`, `StateQueryResult`, the `subscribe` flag of every `QueryMap` and `MutationMap` entry, and `unsubscribe` on the result of a query.
- `client.destroy()` removes every listener that `on()` and `watch()` added.
- The names on the wire are the same, so this works in every host that is deployed today.

**Requests return the data and throw**

- **Changed:** `client.query()` resolves with the host's answer itself and rejects with a `CoreError` when the request fails. In 0.x it resolved with `{ data, error, isError, isSuccess, isLoading, status, refetch }`, also for a failure. Read the answer directly (`const app = await client.query('application.context')`) and catch the error.
- **Changed:** `client.mutate()` no longer takes `onSuccess` and `onError`. It resolves with the answer and rejects with the error, as before; await it instead.
- **Removed types:** `QueryResult`, `BaseQueryResult`, `QueryStatus`, `BaseQueryOptions` and `BaseMutationOptions`. `QueryOptions` and `MutationOptions` hold `params` and `timeoutMs`. Loading state belongs to the app.
- `navigateToExternalUrl('')` rejects with a `CoreError` (`INVALID_REQUEST`); it was a plain `Error` with the same message.
- A failed query or mutation is no longer logged as an error: the caller gets the error. With `debug: true` it is logged at debug level.
