# Sitecore Marketplace SDK: API package

`@sitecore-marketplace-sdk/api` is the typed client for the Sitecore APIs a Marketplace app can call. One client, the same calls in the browser and on a server. The code is generated from the OpenAPI schemas in [`schema`](schema).

This README is for app developers who call Sitecore APIs, and for contributors who change the generated code.

> **New in v1.** This package replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`, and is published as a `next` preview until 1.0: install `@sitecore-marketplace-sdk/api@next`. The 0.x packages are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x).

## Prerequisites

- Node.js 22 or later.
- In the browser: `@sitecore-marketplace-sdk/client` 1.0 or later. The API client sends its requests through the `fetch()` of the client SDK, which earlier versions don't have.

## Calling an API

An API client has one property per API and one method per operation: `api.sites.listSites()`, `api.pages.retrievePage()`. Where the requests go depends on where the code runs.

**In an app that runs in a Sitecore host**, create the API client from the client SDK. The requests go through the host, which adds the access token of the signed-in user:

```ts
import { ClientSDK } from '@sitecore-marketplace-sdk/client';
import { createAPIClient } from '@sitecore-marketplace-sdk/api';

const client = await ClientSDK.init();
const api = createAPIClient(client);

const sites = await api.sites.listSites({ query: { sitecoreContextId } });
```

**On a server**, in a route handler or in a job, create it with a function that returns the access token of your app. The requests go straight to the Edge Platform:

```ts
import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

const api = createAPIServerClient({ getAccessToken });

const sites = await api.sites.listSites({ query: { sitecoreContextId } });
```

`getAccessToken` is called for every request, and the SDK keeps no token. Your function knows which user, organization and tenant a request is for, so it is the place to reuse a token until it expires. After a 401 the client calls it once more with `{ forceRefresh: true }` and sends the request again. A server that signs in with client credentials can keep its token like this:

```ts
let cached: { token: string; expiresAt: number } | undefined;

async function getAccessToken({ forceRefresh = false } = {}) {
  if (!forceRefresh && cached && cached.expiresAt > Date.now() + 60_000) return cached.token;
  const response = await fetch('https://auth.sitecorecloud.io/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.SITECORE_CLIENT_ID!,
      client_secret: process.env.SITECORE_CLIENT_SECRET!,
      audience: 'https://api.sitecorecloud.io',
    }),
  });
  const { access_token, expires_in } = await response.json();
  cached = { token: access_token, expiresAt: Date.now() + expires_in * 1000 };
  return cached.token;
}
```

A token kept like this belongs to one app. For calls on behalf of signed-in users, keep a token per user, never one for all.

The server client takes these options. It reads no environment variables, so it runs the same in Node.js and in edge runtimes:

| Option            | Default                                    | What it does                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getAccessToken`  | required                                   | Returns the token of a request, as above.                                                                                                                                                                         |
| `baseUrl`         | `https://edge-platform.sitecorecloud.io`   | Where the APIs are.                                                                                                                                                                                               |
| `timeout`         | `30_000`                                   | How long one attempt of a call may take, in milliseconds. A call's `timeoutMs` replaces it.                                                                                                                       |
| `retry`           | `{ retries: 2, on: [429, 502, 503, 504] }` | Sends a GET, HEAD, OPTIONS, PUT or DELETE again after these statuses, waiting 0.5 s, then 1 s, or as long as `Retry-After` asks. A `Retry-After` over a minute ends the retries. `{ retries: 0 }` turns them off. |
| `headers`         | none                                       | Headers for every request. They replace the SDK's headers of the same name, except `Authorization` and `sc-marketplace-auth`. A call's `headers` replace these.                                                   |
| `debug`, `logger` | `false`, `console`                         | `debug: true` logs each request and retry, without the token.                                                                                                                                                     |
| `fetch`           | the global `fetch`                         | The `fetch` to send with, for an edge runtime or a test.                                                                                                                                                          |

A call takes the parameters of its operation (`path`, `query`, `body`), and `headers`, `signal` and `timeoutMs` for this call only. When the `signal` aborts, the call rejects with its reason at once. Through the host, a request that has already left still reaches the API: the host finishes it, and the app gets nothing back.

The client SDK and the API client have different jobs. The string keys of the client talk to the host: `client.query('pages.context')` and the other `pages.*` keys talk to the Pages editor. `api.pages` is the Pages REST API.

### Importing one API

`createAPIClient` and `createAPIServerClient` bring every API into your bundle. Each API also has an entry point of its own, with its client factory and its types, so an app that uses one API ships only that one. Pass it the transport for where the code runs:

```ts
// In an app that runs in a Sitecore host
import { hostTransport } from '@sitecore-marketplace-sdk/api';
import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';

const sites = createSitesClient(hostTransport(client));
await sites.listSites({ query: { sitecoreContextId } });
```

```ts
// On a server
import { httpTransport } from '@sitecore-marketplace-sdk/api/server';
import { createSitesClient } from '@sitecore-marketplace-sdk/api/sites';

const sites = createSitesClient(httpTransport({ getAccessToken }));
```

The entry points are `@sitecore-marketplace-sdk/api/agent`, `/authoring`, `/content`, `/content-transfer`, `/pages`, `/search`, `/sites` and `/skills`. The package has no side effects when it loads, so bundlers leave out what an app does not import.

## Results and errors

A call resolves with the body of the response: the list of sites, not an object around it. When the API answers with an HTTP error status, the call rejects with an `APIError`. An HTTP error is never returned as a value.

```ts
import { isAPIError } from '@sitecore-marketplace-sdk/api';

try {
  const site = await api.sites.retrieveSite({ path: { siteId }, query: { sitecoreContextId } });
} catch (error) {
  if (isAPIError(error) && error.status === 404) {
    // error.body is what the API answered; error.suggestion says what to check
  }
  throw error;
}
```

The table lists what an `APIError` carries.

| Property                     | What it is                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `status`                     | The HTTP status of the response                                                   |
| `operation`                  | The operation that failed, such as `sites.retrieveSite`                           |
| `body`                       | The body of the response: parsed when it is JSON, the text otherwise              |
| `requestId`                  | The ID of the request, when the API sent one. Quote it in a support request       |
| `retryable`                  | `true` for 429, 502, 503 and 504: the same call may succeed when it is sent again |
| `suggestion`                 | What to check for this status                                                     |
| `response`                   | The response, for its headers                                                     |
| `code`, `message`, `docsUrl` | As on every SDK error. The code is `API_ERROR`                                    |

- An `APIError` is a `CoreError`, so `isCoreError(error)` is `true` for it. Use `isAPIError` and `isCoreError` rather than `instanceof`: they also recognise an error created by a second copy of the SDK in the same page.
- A call that gets no answer in time rejects with a `CoreError` with the code `TIMEOUT`, which names the operation. On a server, a request that cannot be sent rejects with `EXECUTION_ERROR`, and a failing `getAccessToken` with `TOKEN_ERROR`.
- For the headers or the status of a successful response, pass `raw: true`. The call then resolves with `{ data, response }`.
- `parseAs: 'stream'` resolves with the body as a stream. On a server it arrives as the API sends it. In the browser the host reads the whole response before it passes it on, so the stream holds the full body at once.

What each status and code means, and what to do about it, is in the [error reference](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md#API_ERROR). The `docsUrl` of an `APIError` links there.

## APIs

Each API is a property of the API client, has an entry point of its own, and has its own TypeScript namespace, which holds its request and response types. The table lists them with the schema and the folder of generated code behind each one.

| On the client         | Entry point         | Namespace         | API                                               | Schema                         | Generated code         |
| --------------------- | ------------------- | ----------------- | ------------------------------------------------- | ------------------------------ | ---------------------- |
| `api.agent`           | `/agent`            | `Agent`           | Agent API                                         | `schema/agent.json`            | `src/agent`            |
| `api.authoring`       | `/authoring`        | `Authoring`       | Authoring and Management GraphQL API              | `schema/authoring.yaml`        | `src/authoring`        |
| `api.content`         | `/content`          | `Content`         | Experience Edge Preview and Delivery GraphQL APIs | `schema/content.yaml`          | `src/content`          |
| `api.contentTransfer` | `/content-transfer` | `ContentTransfer` | Content Transfer API                              | `schema/content-transfer.yaml` | `src/content-transfer` |
| `api.pages`           | `/pages`            | `Pages`           | Pages API                                         | `schema/pages.json`            | `src/pages`            |
| `api.search`          | `/search`           | `Search`          | Search API                                        | `schema/search.json`           | `src/search`           |
| `api.sites`           | `/sites`            | `Sites`           | Sites API                                         | `schema/sites.json`            | `src/sites`            |
| `api.skills`          | `/skills`           | `Skills`          | AI skills API                                     | `schema/skills.json`           | `src/skills`           |

`api.content` serves both the Preview and the Delivery API: the Sitecore context ID of a call selects one.

```ts
import type { Sites } from '@sitecore-marketplace-sdk/api';

function siteNames(sites: Sites.ListSitesResponse): string[] {
  return sites.map((site) => site.name ?? '');
}
```

Coming from 0.x (the steps for the client are in [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md)):

- `client.query('xmc.sites.listSites', { params: { query } })` and `client.mutate('ai.skills.generateBrandReview', { params: { body } })` become `api.sites.listSites({ query })` and `api.skills.generateBrandReview({ body })`. There is no `modules` option and no choice between `query` and `mutate`.
- `await experimental_createXMCClient({ getAccessToken })` and `experimental_createAIClient` become `createAPIServerClient({ getAccessToken })`, without `await`. The Edge Platform URL is no longer read from `EDGE_PLATFORM_PROXY_URL`.
- A result is the data itself: `res.data.data` in the browser and `{ data, error }` on a server become the value the call resolves with. An HTTP error status, which came back as `res.data.error` with `isSuccess: true` or as `error`, now rejects with an `APIError`, and a timeout with a `CoreError` instead of a `DOMException`.
- `xmc.preview` and `xmc.live` are one API, `api.content`.
- The types that `xmc` and `ai` exported with an `experimental_` prefix, such as `experimental_Sites`, are the same types without the prefix: `Sites`.
- The deprecated XM Apps API (`xmapp`) is not part of this package. Use the Sites and Pages APIs.

## Generating the code

Each schema is generated once, into its own folder under `src`. The list of schemas, with the namespace of each API, is in [`generate.ts`](generate.ts). The path of each API behind the Edge Platform proxy is in [`src/base-paths.ts`](src/base-paths.ts), which the generator reads.

A generated folder holds one function per operation (`sdk.gen.ts`) and the types (`types.gen.ts`). The functions create no client of their own: each one takes the client that sends the request as an option. The package doesn't export them. The client of an API, in [`src/clients`](src/clients), turns them into its methods, and a transport, in [`src/transport`](src/transport), sends the requests: through the host, or over HTTP.

Never edit the generated files (`*.gen.ts` and the `index.ts` next to them) by hand. After changing a schema or a generator plugin, run the generator from the repository root and commit the result:

```bash
pnpm generate
```

CI fails when the committed code differs from what the generator produces. How to leave an operation out or rename it is described in the [root README](../../README.md#controlling-client-generation-with-x-sc-sdk).

## Documentation

- [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md): the breaking changes of 1.0.
- [Versioning in 1.x](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/versioning.md): what a 1.x release may change.
- [Error reference](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md): every error code, its causes and the fix.

## License

This package is part of the Sitecore Marketplace SDK, licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in this package. The HTTP client that the generated code uses is covered by [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
