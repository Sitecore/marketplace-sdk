# Sitecore Marketplace SDK: API package

`@sitecore-marketplace-sdk/api` holds the type-safe interfaces for the Sitecore APIs a Marketplace app can call. The code is generated from the OpenAPI schemas in [`schema`](schema).

> **Work in progress on v1.** This package replaces `@sitecore-marketplace-sdk/xmc` and `@sitecore-marketplace-sdk/ai`, and is published as a `next` preview until 1.0. The 0.x packages are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x).

## Prerequisites

Node.js 22 or later.

## APIs

Each API has its own namespace. The table lists the namespaces and the schema each one is generated from.

| Namespace | API | Schema |
| --- | --- | --- |
| `agent` | Agent API | `schema/agent.json` |
| `authoring` | Authoring and Management GraphQL API | `schema/authoring.yaml` |
| `contentTransfer` | Content Transfer API | `schema/content-transfer.yaml` |
| `preview`, `live` | Experience Edge Preview and Delivery GraphQL APIs | `schema/content.yaml` |
| `pages` | Pages API | `schema/pages.json` |
| `search` | Search API | `schema/search.json` |
| `sites` | Sites API | `schema/sites.json` |
| `skills` | AI skills API | `schema/skills.json` |

## Generating the code

Each schema is generated once, into its own folder under `src`: `src/sites`, `src/pages` and so on. The list of schemas, with the namespace and the path of each API behind the Edge Platform proxy, is in [`generate.ts`](generate.ts).

Never edit the generated files (`*.gen.ts` and the `index.ts` next to them) by hand. After changing a schema or a generator plugin, run the generator from the repository root and commit the result:

```bash
pnpm generate
```

CI fails when the committed code differs from what the generator produces. How to leave an operation out or rename it is described in the [root README](../../README.md#controlling-client-generation-with-x-sc-sdk).

## License

This package is part of the Sitecore Marketplace SDK, licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in this package. The bundled HTTP client is covered by [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
