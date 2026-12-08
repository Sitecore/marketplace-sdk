# Sitecore Marketplace SDK: API package

`@sitecore-marketplace-sdk/api` holds the type-safe interfaces for the Sitecore APIs a Marketplace app can call. The code is generated from the OpenAPI schemas in [`schema`](schema).

> **Work in progress on v1.** This package replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`, and is published as a `next` preview until 1.0. Today it exports the request and response types of each API. The client that calls the APIs, in the browser through the host and on a server over HTTP, is the next step. Until then, use the 0.x packages, which are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x).

## Prerequisites

Node.js 22 or later.

## APIs

Each API has its own TypeScript namespace, which holds its request and response types. The table lists them with the schema and the folder of generated code behind each one.

| Namespace | API | Schema | Generated code |
| --- | --- | --- | --- |
| `Agent` | Agent API | `schema/agent.json` | `src/agent` |
| `Authoring` | Authoring and Management GraphQL API | `schema/authoring.yaml` | `src/authoring` |
| `Content` | Experience Edge Preview and Delivery GraphQL APIs | `schema/content.yaml` | `src/content` |
| `ContentTransfer` | Content Transfer API | `schema/content-transfer.yaml` | `src/content-transfer` |
| `Pages` | Pages API | `schema/pages.json` | `src/pages` |
| `Search` | Search API | `schema/search.json` | `src/search` |
| `Sites` | Sites API | `schema/sites.json` | `src/sites` |
| `Skills` | AI skills API | `schema/skills.json` | `src/skills` |

```ts
import type { Sites } from '@sitecore-marketplace-sdk/api';

function siteNames(sites: Sites.ListSitesResponse): string[] {
  return sites.map((site) => site.name ?? '');
}
```

Coming from 0.x:

- The types that `xmc` and `ai` exported with an `experimental_` prefix, such as `experimental_Sites`, are the same types without the prefix: `Sites`.
- The deprecated XM Apps API (`xmapp`) is not part of this package. Use the Sites and Pages APIs.

## Generating the code

Each schema is generated once, into its own folder under `src`. The list of schemas, with the namespace of each API, is in [`generate.ts`](generate.ts). The path of each API behind the Edge Platform proxy is in [`src/base-paths.ts`](src/base-paths.ts), which the generator reads.

A generated folder holds one function per operation (`sdk.gen.ts`) and the types (`types.gen.ts`). The functions create no client of their own: each one takes the client that sends the request as an option. The package doesn't export them yet.

Never edit the generated files (`*.gen.ts` and the `index.ts` next to them) by hand. After changing a schema or a generator plugin, run the generator from the repository root and commit the result:

```bash
pnpm generate
```

CI fails when the committed code differs from what the generator produces. How to leave an operation out or rename it is described in the [root README](../../README.md#controlling-client-generation-with-x-sc-sdk).

## License

This package is part of the Sitecore Marketplace SDK, licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in this package. The HTTP client that the generated code uses is covered by [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
