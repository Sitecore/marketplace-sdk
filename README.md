# Sitecore Marketplace SDK

The open-source Sitecore Marketplace SDK lets JavaScript/TypeScript developers build apps that extend and customize Sitecore products. 

This mono-repository manages the following Marketplace SDK packages:
- `core` – an internal package that sets up secure communication between a Marketplace application (the client) and Sitecore (the host), using the web browser's [PostMessage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage). For more information, refer to the package [README](packages/core/README.md).
- `client` – required for all Marketplace applications. This package provides secure, bidirectional communication between the Marketplace app and Sitecore. It lets you make queries and mutations. Queries support one-off data requests and subscriptions for live updates. Mutations trigger state changes or HTTP requests in Sitecore. For more information, refer to the package [README](packages/client/README.md).
- `api` – type-safe interfaces for the Sitecore APIs a Marketplace app can call: Sites, Pages, the Agent API, AI skills and others. It replaces the 0.x packages `xmc` and `ai`, which are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x). For more information, refer to the package [README](packages/api/README.md).

The packages expose uniform, type-safe, and developer-friendly APIs to speed up your Marketplace app development work.

> **`main` is work in progress on v1.** Previews are published to npm under the `next` tag. The 0.x packages, which `npm install` gives you, are maintained on [`release/0.x`](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x). See [Release lines](CONTRIBUTING.md#release-lines).

## Getting started

### Use the SDK in your app
To use the Marketplace SDK in your app, start by installing the `client` package, which is required for all Marketplace apps:
```bash
npm install @sitecore-marketplace-sdk/client
```
If your app needs to call Sitecore APIs, also install the 0.x packages `xmc` (XM Cloud APIs) or `ai` (AI skills APIs):
```bash
npm install @sitecore-marketplace-sdk/xmc
npm install @sitecore-marketplace-sdk/ai
```

In v1, the `api` package replaces both.

  > [!NOTE]
  > For Intellisense to work correctly with the SDK packages, make sure all peer dependencies are installed and their versions are compatible. Issues with peer dependencies are logged in your terminal.

Then, refer to the READMEs of the installed packages, the reference documentation in the `/docs` folder, and the official [Marketplace developer documentation](https://doc.sitecore.com/mp/en/developers/marketplace/introduction-to-sitecore-marketplace.html) and [Marketplace SDK documentation](https://doc.sitecore.com/mp/en/developers/sdk/latest/sitecore-marketplace-sdk/sitecore-marketplace-sdk-for-javascript.html).

### Contribute to the SDK 
This section describes how to work with the monorepo so you can contribute to the SDK development.

Which branch to target is in [CONTRIBUTING.md](CONTRIBUTING.md#release-lines), and how releases are published in [RELEASING.md](RELEASING.md).

#### Monorepo structure

The repository is structured as follows:

```
/root
├── package.json  // Root configuration, workspaces, and monorepo scripts
├── lerna.json    // Lerna configuration for multi-package management
├── packages
│     ├── core    // Core SDK (communication layer)
│     ├── client  // Client SDK (client application integration)
│     ├── api     // API package (type-safe interfaces for Sitecore APIs)
│     └── shared  // Private: the HTTP client and the code generator plugins used by api
└── docs          // Reference documentation and project guides
```

#### Prerequisites

- Node.js 24.15 or later, the major CI runs. On Node.js 22, use 22.22.2 or later. Check your installed version by using the `node --version` command.
- pnpm 11. The version is pinned in the root `package.json` (`packageManager`), so Corepack and pnpm itself switch to it. Check your installed version by using the `pnpm --version` command.

#### Installation

Install dependencies from the root:

```bash
pnpm install
```

This installs all dependencies across the packages and sets up the workspaces.

#### AI guidance for contributors

This repository includes AI guidance files for Cursor, GitHub Copilot, and other coding agents:

- `.cursor/rules/` for detailed repo rules and Sitecore Marketplace SDK conventions.
- `.github/copilot-instructions.md` for project-wide Copilot instructions.
- `llms.txt` for a concise LLM-friendly overview of the repo structure and source-of-truth files.

These files are intended to help contributors and AI coding agents stay aligned with the monorepo structure, generated-code boundaries, and contribution workflow.

#### Monorepo commands

Here are the main monorepo commands defined in the root `package.json`:

- **Build all packages**  
  Build every package (for example, transpiling TypeScript):

  ```bash
  pnpm build
  ```

- **Clean all packages**  
  Remove build artifacts (such as the `dist` directories):

  ```bash
  pnpm clean
  ```

- **Lint all packages**  
  Run ESLint checks across all packages:

  ```bash
  pnpm lint
  ```

- **Run all tests**  
  Execute test suites for each package:

  ```bash
  pnpm test:all
  ```

- **Generate Client SDK types**  
  Automatically generate static TypeScript types for the Client SDK based on the defined schema:

  ```bash
  pnpm generate:client
  ```

- **Generate the API code from OpenAPI schemas**
  Generate the code of the `api` package from the OpenAPI schemas in `packages/api/schema`, one folder per schema:

  ```bash
  pnpm generate
  ```

#### Controlling client generation with `x-sc-sdk`

The API code is generated from OpenAPI schemas with the shared `schema-patcher` plugin (`packages/shared/plugins/schema-patcher`). Add the `x-sc-sdk` vendor extension to a path or an operation in the schema to control what gets generated.

| Property | Type | Description |
| --- | --- | --- |
| `generate` | `boolean` | Set to `false` to exclude the operation from the generated client. Defaults to `true`. |
| `operationName` | `string` | Overrides the operation ID, which determines the generated function name. Operation level only. |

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

#### Working with individual packages

Each package is inside the `packages/` directory. For example, to work with the Core SDK:

1. Navigate into the package folder:
   ```bash
   cd packages/core
   ```
2. Use package-specific scripts (e.g., `build`, `lint`, `test`) as defined in its own `package.json`.
  
## License 
The Sitecore Marketplace SDK is licensed under the Apache 2.0 License. Refer to the [LICENSE](./LICENSE.md) file in the repository root.

## Status
The Sitecore Marketplace SDK is actively maintained.
