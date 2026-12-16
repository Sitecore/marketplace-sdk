# Sitecore Marketplace SDK

The Sitecore Marketplace SDK is for JavaScript and TypeScript developers who build Marketplace apps: web apps that Sitecore products, the hosts, show in an iframe. The SDK connects an app to its host and calls Sitecore APIs for it, in the browser and on a server. This repository holds its packages.

> **`main` is work in progress on v1.** Previews are published to npm under the `next` tag. The 0.x packages, which `npm install` gives you, are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x). See [Release lines](CONTRIBUTING.md#release-lines).

## Packages

The table lists the packages this repository publishes to npm.

| Package                                                           | What it is for                                                                                                                                                                           |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@sitecore-marketplace-sdk/client`](packages/client/README.md)   | Required in every app. Connects to the host, reads and changes what the host knows, and listens for its events.                                                                          |
| [`@sitecore-marketplace-sdk/api`](packages/api/README.md)         | Typed clients for the Sitecore APIs an app can call, such as Sites, Pages and the Agent API. The same calls in the browser and on a server. It replaces the 0.x packages `xmc` and `ai`. |
| [`@sitecore-marketplace-sdk/core`](packages/core/README.md)       | Internal. The messaging that the client and the host share. The client installs it.                                                                                                      |
| [`@sitecore-marketplace-sdk/codemod`](packages/codemod/README.md) | Rewrites the code of an app from SDK 0.x to 1.0.                                                                                                                                         |

## Getting started

You need Node.js 22 or later to build an app and to run server code. Install the client, and the API package if the app calls Sitecore APIs:

```bash
npm install @sitecore-marketplace-sdk/client @sitecore-marketplace-sdk/api
```

Until 1.0 is released, `npm install` gives you 0.x. For the v1 previews, add `@next` to each package name.

In the app, connect to the host, then ask it for what you need:

```ts
import { ClientSDK } from '@sitecore-marketplace-sdk/client';
import { createAPIClient } from '@sitecore-marketplace-sdk/api';

const client = await ClientSDK.init();
const app = await client.query('application.context');

// Sitecore API calls go through the host, which adds the signed-in user's token.
const api = createAPIClient(client);
const sitecoreContextId = app.resourceAccess?.[0]?.context.preview;
const sites = await api.sites.listSites({ query: { sitecoreContextId } });

// In Pages: the current page, then every change
const stop = client.watch('pages.context', (context) => render(context.pageInfo));
```

On a server, the same API calls go straight to Sitecore with your app's own token:

```ts
import { createAPIServerClient } from '@sitecore-marketplace-sdk/api/server';

const api = createAPIServerClient({ getAccessToken });
const sites = await api.sites.listSites({ query: { sitecoreContextId } });
```

### How an app calls the SDK

What you talk to decides how you call it. Features of the host have string keys, because the host answers requests by name. Commands to the host are methods of the client. Sitecore REST APIs are typed methods of the API client. The table shows each case.

| You want to                     | Use                                              | Example                                                              |
| ------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------- |
| Read something the host knows   | `client.query`, by key                           | `await client.query('application.context')`                          |
| Follow a value the host updates | `client.watch`, by key                           | `client.watch('pages.context', render)`                              |
| Change something in the host    | `client.mutate`, by key                          | `await client.mutate('application.urlState', { params: { state } })` |
| Hear an event from the host     | `client.on`, by event name                       | `client.on('pages.content.fieldsUpdated', refresh)`                  |
| Tell the host to do something   | A method of the client                           | `client.closeApp()`, `client.setRoute(path)`                         |
| Call a Sitecore REST API        | A method of the API client, the same on a server | `api.sites.listSites({ query })`                                     |

- The `pages.*` keys of the client talk to the Pages editor in the host. `api.pages` is the Pages REST API.
- A direct method of the client has a capability name: the host action it sends, such as `pages.getValue` for `getValue()`. The [client README](packages/client/README.md#direct-methods) lists each method with its capability name.

## Documentation

- [Migrating to v1](docs/migrating-to-v1.md): the breaking changes of 1.0, and the codemod that rewrites most of them.
- [Versioning in 1.x](docs/versioning.md): what a 1.x release may change.
- [Error reference](docs/errors.md): what each error code means and how to fix it.
- The README of each package, linked in the table above, and the [documentation index](docs/README.md).
- The official [Marketplace developer documentation](https://doc.sitecore.com/mp/en/developers/marketplace/introduction-to-sitecore-marketplace.html) and [Marketplace SDK documentation](https://doc.sitecore.com/mp/en/developers/sdk/latest/sitecore-marketplace-sdk/sitecore-marketplace-sdk-for-javascript.html).

## Contribute to the SDK

This section is for contributors: how the repository is laid out and how to build and test it. Which branch to target is in [CONTRIBUTING.md](CONTRIBUTING.md#release-lines), and how releases are published in [RELEASING.md](RELEASING.md).

### Repository structure

```
/root
├── package.json   // Root configuration, workspaces and scripts
├── packages
│     ├── core     // Messaging between app and host
│     ├── client   // The client SDK for apps
│     ├── api      // Typed clients for the Sitecore APIs
│     ├── codemod  // Rewrites app code from 0.x to 1.0
│     └── shared   // Private: the HTTP client and the code generator plugins that api uses
└── docs           // Guides and generated reference
```

### Prerequisites

- Node.js 24.15 or later, the major CI runs. On Node.js 22, use 22.22.2 or later. Check your installed version by using the `node --version` command.
- pnpm 11. The version is pinned in the root `package.json` (`packageManager`), so Corepack and pnpm itself switch to it. Check your installed version by using the `pnpm --version` command.

### Installation

Install the dependencies from the root. This also builds every package.

```bash
pnpm install
```

### Commands

The table lists the main commands of the root `package.json`.

| Command            | What it does                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `pnpm build`       | Builds every package.                                                                                             |
| `pnpm clean`       | Removes the build output, such as the `dist` folders.                                                             |
| `pnpm lint`        | Runs ESLint on every package.                                                                                     |
| `pnpm test:all`    | Runs the tests of every package.                                                                                  |
| `pnpm check:types` | Checks the types each published package exposes, with arethetypeswrong.                                           |
| `pnpm size`        | Checks the bundle size of each entry point of the API package.                                                    |
| `pnpm generate`    | Generates the code of the `api` package from the OpenAPI schemas in `packages/api/schema`, one folder per schema. |

To work on one package, run its own scripts (`build`, `test`) from its folder, such as `packages/core`.

### Controlling client generation with `x-sc-sdk`

The API code is generated from OpenAPI schemas with the shared `schema-patcher` plugin (`packages/shared/plugins/schema-patcher`). Add the `x-sc-sdk` vendor extension to a path or an operation in the schema to control what gets generated.

| Property        | Type      | Description                                                                                     |
| --------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `generate`      | `boolean` | Set to `false` to exclude the operation from the generated client. Defaults to `true`.          |
| `operationName` | `string`  | Overrides the operation ID, which determines the generated function name. Operation level only. |

Rules:

- Operation-level `x-sc-sdk` overrides path-level `x-sc-sdk`. For example, `generate: true` on an operation keeps it even if its path has `generate: false`.
- A path with no remaining operations is removed.
- Component schemas that are only referenced (directly or transitively) by excluded operations are removed from the intermediate representation, so their TypeScript types are not emitted. Schemas still used by a generated operation are kept. Runtime definitions in `schemas.gen.ts` are not cleaned up by this step.
- `x-sc-sdk` at the document root or on component schemas is ignored.

```json
"paths": {
  "/api/skills/v1/brandreview/generate": {
    "post": {
      "operationId": "generate_brand_review_post",
      "x-sc-sdk": { "generate": true, "operationName": "generateBrandReview" }
    }
  },
  "/api/skills/v1/embeddings/generate": {
    "post": {
      "operationId": "generate_embeddings_post",
      "x-sc-sdk": { "generate": false }
    }
  }
}
```

## License

The Sitecore Marketplace SDK is licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in the repository root.
