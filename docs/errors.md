# Error reference

This page explains every error code of the Marketplace SDK: what it means, what usually causes it, and how to fix it. It is for developers of Marketplace apps who catch an error from `@sitecore-marketplace-sdk/client` or `@sitecore-marketplace-sdk/api`. Each error's `docsUrl` links to the section of its code on this page.

## How to read an error

Every error the SDK raises is a `CoreError`. An error from a Sitecore API is an `APIError`, which is a `CoreError` too, with the code `API_ERROR`. The table lists what every error carries.

| Property     | What it is                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| `code`       | The kind of failure: one of the codes on this page. Match on the code, not on the message.                           |
| `message`    | What failed, in words. It often names the action and how long the SDK waited.                                        |
| `suggestion` | What you can do about it.                                                                                            |
| `action`     | The host action or the API operation the error belongs to, such as `application.context:query` or `sites.listSites`. |
| `details`    | More data, when there is any. For example, `details.reason` says why URL state could not be saved.                   |
| `docsUrl`    | The section of this page for the code.                                                                               |

Use `isCoreError()` and `isAPIError()` to recognise an error, not `instanceof`. They also work when an app bundles two copies of the SDK, where `instanceof` fails. `isCoreError` and `ErrorCode` come from the client package, and `isAPIError` from the API package.

```ts
import { ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/client';
import { isAPIError } from '@sitecore-marketplace-sdk/api';

try {
  const sites = await api.sites.listSites({ query: { sitecoreContextId } });
  renderSites(sites);
} catch (error) {
  if (isAPIError(error)) {
    showError(`${error.operation} failed with ${error.status}`, error.suggestion);
  } else if (isCoreError(error) && error.code === ErrorCode.TIMEOUT) {
    showError('Sitecore did not answer in time.', error.suggestion);
  } else {
    throw error;
  }
}
```

A host or an SDK of a later version can send a code that is not on this page. When you `switch` on `code`, keep a `default` branch.

## The codes

The table lists each code with a one-line meaning. The sections below say more about each one.

| Code                                            | Meaning                                                                                |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| [`TIMEOUT`](#TIMEOUT)                           | The host or an API did not answer in time.                                             |
| [`HANDSHAKE_FAILED`](#HANDSHAKE_FAILED)         | The client could not connect to a host.                                                |
| [`INVALID_ORIGIN`](#INVALID_ORIGIN)             | An origin is not a valid URL, or a message came from an origin the SDK doesn't accept. |
| [`UNKNOWN_ERROR`](#UNKNOWN_ERROR)               | The other side reported a failure without details.                                     |
| [`INVALID_REQUEST`](#INVALID_REQUEST)           | A parameter of the call is missing or wrong.                                           |
| [`METHOD_NOT_FOUND`](#METHOD_NOT_FOUND)         | The other side has no handler for the action.                                          |
| [`NOT_SUPPORTED`](#NOT_SUPPORTED)               | The host knows the action but can't perform it.                                        |
| [`EXECUTION_ERROR`](#EXECUTION_ERROR)           | The other side failed while it handled the request, or a request could not be sent.    |
| [`INVALID_STATE`](#INVALID_STATE)               | The call is not possible in the current state.                                         |
| [`NOT_INITIALIZED`](#NOT_INITIALIZED)           | The SDK was used before it was initialized.                                            |
| [`ALREADY_INITIALIZED`](#ALREADY_INITIALIZED)   | The SDK was initialized again with other options.                                      |
| [`NOT_CONNECTED`](#NOT_CONNECTED)               | The client is not connected yet, or it was destroyed.                                  |
| [`INITIALIZATION_ERROR`](#INITIALIZATION_ERROR) | The SDK could not be set up with what it was given.                                    |
| [`TOKEN_ERROR`](#TOKEN_ERROR)                   | An access token could not be fetched.                                                  |
| [`IFRAME_ERROR`](#IFRAME_ERROR)                 | The host could not load the app in its iframe.                                         |
| [`API_ERROR`](#API_ERROR)                       | A Sitecore API answered with an HTTP error status.                                     |

## <a id="TIMEOUT"></a>TIMEOUT

**What it means.** A request got no answer within its time limit. The client raises it for a request to the host: `query()`, `mutate()` or a direct method such as `getValue()`. The API package raises it for an API call. The message names the action or the operation and how long the SDK waited, for example `Request "sites.listSites" timed out after 30000 ms`. `details` holds `action` and `timeoutMs`.

**Common causes.**

- The operation is slow, for example an API call that returns a lot of data.
- The host is busy, or its page is reloading.
- On a server, the API or the network is slow.

**Fix.**

- Give a slow call more time: `timeoutMs` on the call (`client.query(key, { timeoutMs })`, `api.sites.listSites({ timeoutMs })`), or `timeout` in `ClientSDK.init()` or `createAPIServerClient()`. Both default to 30 seconds.
- Try again, if the call is safe to repeat.
- A client that can't connect when it starts gets [`HANDSHAKE_FAILED`](#HANDSHAKE_FAILED), not `TIMEOUT`.

## <a id="HANDSHAKE_FAILED"></a>HANDSHAKE_FAILED

**What it means.** The client could not connect to a host. The handshake is the first exchange between the app and its host, and `ClientSDK.init()` and `client.connect()` wait for it. The message says what happened: `No host answered the handshake within 30000 ms`, or `The host refused the handshake: <reason>`.

**Common causes.**

- The app is not running inside a Sitecore host: it was opened directly in a browser tab, or in a test.
- The host is on an origin the client doesn't accept. Without `origin`, the client accepts production Sitecore hosts only, on `sitecorecloud.io` and `sitecorecloud.app`. A staging host, on `sitecore-staging.cloud`, is accepted only when `debug` is on or the app runs on `localhost`. A deployed build shown in a staging host fails here.
- `origin` names another host than the one showing the app, or `target` is not the host's window.
- The host refused the connection. The message gives its reason.

**Fix.**

- Open the app from the Sitecore host it is installed in.
- Pass the host's URL as `origin`, such as `'https://pages.sitecorecloud.io'`, or an array of URLs. For a staging host, pass its URL or turn on `debug`.
- Look in the browser console for an [`INVALID_ORIGIN`](#INVALID_ORIGIN) warning. It names the origin of the page that answered, which is the origin to allow.
- The handshake waits as long as `timeout` allows, 30 seconds by default.

## <a id="INVALID_ORIGIN"></a>INVALID_ORIGIN

**What it means.** An origin can't be used. The SDK raises it in two places:

- `ClientSDK.init()` rejects with it, and `ClientSDK.create()` throws it, when `origin` is not a URL, `'sitecore'` or `'self'`, when it is an empty array, or when a single `origin` can never exchange messages: it must use `https:`, or `http:` on your own machine (`localhost`, `*.localhost`, `127.0.0.1` or `[::1]`).
- The SDK logs it as a warning, and throws nothing, for each message from a page whose origin it doesn't accept. It ignores that message.

**Common causes.**

- A typo in `origin`, or a value without the scheme, such as `'pages.sitecorecloud.io'`.
- A host on plain `http:` that is not on your machine.
- A warning at run time: another page posted a message to the app, or the host is on an origin that `origin` doesn't allow.

**Fix.**

- Pass a full URL with `https:`, an array of URLs, `'sitecore'` or `'self'`, or leave `origin` out.
- If the warning names your host, allow that origin. See [`HANDSHAKE_FAILED`](#HANDSHAKE_FAILED).

## <a id="UNKNOWN_ERROR"></a>UNKNOWN_ERROR

**What it means.** The other side reported that a request failed, but sent no error with it.

**Common causes.** A host that answers with a failure and no details.

**Fix.** Try again. If it keeps happening, turn on `debug: true` to log the exchange, and report the `action` and the host it happened in.

## <a id="INVALID_REQUEST"></a>INVALID_REQUEST

**What it means.** A parameter of the call is missing or wrong. The client raises it before it sends anything, and a host raises it when it refuses the parameters of an action. `details.reason`, when set, says what is wrong.

**Common causes.**

- `navigateToExternalUrl('')` or `setRoute('')`: both need a value.
- URL state that can't be saved with `client.mutate('application.urlState', …)`. The table lists the values of `details.reason`, which `UrlStateErrorReason` names.

  | `details.reason`   | Why                                                                                                                                                                                                         |
  | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `NOT_PLAIN_OBJECT` | The state is not a plain object, for example an array or a class instance.                                                                                                                                  |
  | `NOT_SERIALIZABLE` | The state holds a value JSON can't hold (a function, `NaN`, a `Date`, a circular reference, `undefined` in an array), is nested over 32 levels, or uses `__proto__`, `constructor` or `prototype` as a key. |
  | `STATE_TOO_LARGE`  | The state is over 8 KB of JSON, or over 1,024 characters encoded.                                                                                                                                           |
  | `HOST_STATE_FULL`  | The host's URL has no room left for the state.                                                                                                                                                              |

**Fix.**

- Check the parameters of the call. For URL state, keep only plain JSON in it, and store IDs rather than whole records.

## <a id="METHOD_NOT_FOUND"></a>METHOD_NOT_FOUND

**What it means.** The other side has no handler for the action. The message names it, for example `No handler found for request action "<action>".`

**Common causes.**

- The host is older than the action.
- Code that sends an action by a name the host doesn't know.

The client 1.0 reports most of these cases as [`NOT_SUPPORTED`](#NOT_SUPPORTED) instead: it does so for every host on host-sdk 2.7 or earlier, and it does not send an action that a later host doesn't list in its capabilities.

**Fix.** Check the action name. Check `client.supports(action)` before calling an action that not every host has, or handle the error.

## <a id="NOT_SUPPORTED"></a>NOT_SUPPORTED

**What it means.** The host knows the action, but can't perform it here. The message names the action, and the suggestion says what to check.

**Common causes.**

- The action belongs to another host. For example, `getValue()` works in a Pages custom field, and `client.mutate('pages.reloadCanvas')` works in Pages only.
- The host app didn't give the host SDK what the action needs. For example, URL state is turned off in that host, or the host can't call Sitecore APIs for apps.
- The host lists its capabilities in the handshake, and the action is not on the list. The client then fails at once, without asking the host.

**Fix.** Check before you call, or handle the error:

```ts
import { ErrorCode, isCoreError } from '@sitecore-marketplace-sdk/client';

if (client.supports('application.urlState')) {
  await client.mutate('application.urlState', { params: { state: { tab: 'seo' } } });
}

try {
  await client.mutate('pages.reloadCanvas');
} catch (error) {
  if (!isCoreError(error) || error.code !== ErrorCode.NOT_SUPPORTED) throw error;
  // Not in Pages: nothing to reload.
}
```

`client.supports()` is `false` in a host on host-sdk 2.7 or earlier, even for actions that work there, because such a host sends no capabilities. In code that runs in those hosts too, call the action and handle `NOT_SUPPORTED`.

## <a id="EXECUTION_ERROR"></a>EXECUTION_ERROR

**What it means.** The other side failed while it handled the request, and the message says what failed there. On a server, the API package also raises it when a request could not be sent at all: `<operation> could not be sent: <reason>`.

**Common causes.**

- An error inside the host, for example in a host method the action calls.
- On a server: no network, a DNS error, or a wrong `baseUrl`.

**Fix.** Read the message. On a server, check the network connection and the URL the client sends to. If the error comes from the host and keeps happening, report the message and the `action`.

## <a id="INVALID_STATE"></a>INVALID_STATE

**What it means.** The call is not possible in the current state. The message says which state is missing.

**Common causes.** Saving URL state after the user switched to another organization or tenant on the same page: the host ties the URL state of each app instance to the organization and tenant it started with.

**Fix.** Don't repeat the call: it fails the same way every time. After an organization or tenant switch, stop saving URL state in that app instance.

## <a id="NOT_INITIALIZED"></a>NOT_INITIALIZED

**What it means.** The client can't send, because it is not connected and can't connect any more.

**Common causes.** A request or `setRoute()` on a client from `ClientSDK.create()` whose `connect()` rejected: a client that could not connect stops listening and can't be used. Code that uses `CoreSDK` directly and sends before calling `initialize()`.

**Fix.** After a failed `connect()`, create a new client with `ClientSDK.create()` or `ClientSDK.init()`.

## <a id="ALREADY_INITIALIZED"></a>ALREADY_INITIALIZED

**What it means.** `ClientSDK.init()` was called again with other options while the first client is still in use. A second call with the same options resolves with the same client, so React StrictMode, which runs effects twice in development, does not cause this error, as long as the options are the same: `target` and `logger` are the same only when they are the same object.

**Common causes.** Two parts of the app call `ClientSDK.init()` with different options, such as a different `origin` or `debug`. A `logger` or `target` object created anew for each call, for example inside a React component: create it once, outside the component.

**Fix.** Call `ClientSDK.init()` once and share the client. To change the options, call `destroy()` on the first client before the next `init()`. For a second client next to the first, use `ClientSDK.create()`.

## <a id="NOT_CONNECTED"></a>NOT_CONNECTED

**What it means.** The client is not connected to the host. The message says which case it is:

- `Bridge is not connected. Call connect() first.`: a request, or `setRoute()`, on a client from `ClientSDK.create()` before `connect()` completed.
- `This client was destroyed`: a call on a client after `destroy()`.
- `SDK destroyed`: a request that was still waiting for its answer when the client was destroyed.

**Fix.**

- Await `ClientSDK.init()`, or `client.connect()`, before sending requests. `on()` and `watch()` can start earlier: a watch asks for its value once the client is connected.
- Don't use a client after `destroy()`. If the app destroys its client when a component unmounts, a request that was still waiting rejects with this error; you can ignore it there.

## <a id="INITIALIZATION_ERROR"></a>INITIALIZATION_ERROR

**What it means.** The SDK could not be set up with what it was given.

**Common causes.** `createAPIClient()` or `hostTransport()` was given something other than a `ClientSDK` of `@sitecore-marketplace-sdk/client` 1.0 or later, for example a 0.x client, which has no `fetch()`.

**Fix.** Pass the client that `ClientSDK.init()` of client 1.0 or later resolves with. On a server, use `createAPIServerClient()` from `@sitecore-marketplace-sdk/api/server` instead.

## <a id="TOKEN_ERROR"></a>TOKEN_ERROR

**What it means.** An access token could not be fetched. On a server, the API client raises it when your `getAccessToken` function throws or rejects. The message includes the reason, and `details` holds what your function threw.

**Common causes.**

- Wrong or expired client credentials.
- The authorization server can't be reached.
- On behalf of a user: the user's session has ended.

**Fix.** Check your `getAccessToken` function and the credentials it uses. In a Sitecore host, the host fetches the token, and the app doesn't call `getAccessToken`.

## <a id="IFRAME_ERROR"></a>IFRAME_ERROR

**What it means.** The host could not load the app in its iframe. The host SDK raises it inside the host app; the app itself never receives it, because it did not load.

**Common causes.**

- The app's URL is not reachable.
- The app's server forbids framing, with `X-Frame-Options` or the `frame-ancestors` directive of its `Content-Security-Policy`.

**Fix.** Check that the app's URL loads, over `https:`, and that its server allows the Sitecore host to show it in an iframe.

## <a id="API_ERROR"></a>API_ERROR

**What it means.** A Sitecore API answered a call with an HTTP error status. The call rejects with an `APIError`, in the browser and on a server; a method of the API client never returns an HTTP error as a value. (`client.fetch()`, which the API client sends its requests with, resolves with the response for every status, as the browser's `fetch` does.) The message names the operation and the status, and adds the reason from the response body when there is one, for example `sites.retrieveSite failed with 404 Not Found: Site not found`. The table lists what an `APIError` carries in addition to the properties of every error.

| Property    | What it is                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `status`    | The HTTP status of the response.                                                                                                   |
| `operation` | The operation that failed, such as `sites.retrieveSite`.                                                                           |
| `body`      | The body of the response: parsed when it is JSON, the text otherwise.                                                              |
| `requestId` | The ID of the request, from the response headers or a `traceId` in the body, when the API sent one. Quote it in a support request. |
| `retryable` | `true` for 429, 502, 503 and 504: the same call may succeed when it is sent again.                                                 |
| `response`  | The response, for its headers. Its body has been read: it is in `body`.                                                            |

On a server, the API client already retries some failures before it rejects: after a 401 it asks `getAccessToken` for a new token once and sends the call again, and for GET, HEAD, OPTIONS, PUT and DELETE it sends the call up to two more times after 429, 502, 503 or 504 (the `retry` option changes this). In the browser, calls go through the host and the SDK doesn't retry them.

The sections below cover the common statuses.

### 400 Bad Request and 422 Unprocessable Content

The API refused the parameters of the call. `body` says which parameter and why. Check the parameters against the API's documentation and its types in the API package.

### 401 Unauthorized

The access token was missing, expired or not accepted. In a Sitecore host, the host sends the signed-in user's token: check that the user is still signed in. On a server, check what `getAccessToken` returns; the client already asked it for a new token and sent the call once more before it failed.

### 403 Forbidden

The user or the app may not do this. Check the permissions of the app, and that `sitecoreContextId` belongs to a tenant the app is installed in. The context IDs of the app are in `resourceAccess` of `client.query('application.context')`.

### 404 Not Found

Nothing was found for these parameters. Check the IDs in the call and `sitecoreContextId`. To treat a missing item as a normal result:

```ts
import { isAPIError } from '@sitecore-marketplace-sdk/api';

async function findSite(siteId: string) {
  try {
    return await api.sites.retrieveSite({ path: { siteId }, query: { sitecoreContextId } });
  } catch (error) {
    if (isAPIError(error) && error.status === 404) return undefined;
    throw error;
  }
}
```

### 409 Conflict

The call conflicts with the current state of the resource, for example a name that is already taken, or a change to something another user changed first. Read the resource again, then retry.

### 429 Too Many Requests

The app sent too many requests. Wait, then try again. The `Retry-After` header of `error.response` says how long to wait. Spread out bursts of calls.

### 500 and other 5xx statuses

The API failed or is not available. 502, 503 and 504 usually pass: `retryable` is `true` for them. Try again later. If it keeps happening, report it with `requestId`.

A call whose `signal` aborts rejects with the reason of the signal, not with an SDK error.
