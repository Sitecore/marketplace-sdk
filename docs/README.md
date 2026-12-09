# Marketplace SDK documentation

This folder holds the guides of the Sitecore Marketplace SDK and its generated reference. It is for developers of Marketplace apps. For an overview of the SDK and a first example, start with the [root README](../README.md).

## Guides

The table lists the guides and what each one covers.

| Guide                                 | What it covers                                                                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| [Migrating to v1](migrating-to-v1.md) | Every breaking change of `client` and `core` 1.0, the move from `xmc` and `ai` to `api`, and the codemod that rewrites most of them. |
| [Versioning in 1.x](versioning.md)    | What a 1.x release may change, and what waits for 2.0.                                                                               |
| [Error reference](errors.md)          | What each error code means, what usually causes it, and how to fix it.                                                               |

## Packages

Each package has a README with its installation and usage. The table links them.

| Package                                    | What it is for                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| [`client`](../packages/client/README.md)   | Connects an app to its host: queries, mutations, events, and the direct methods with their capability names. |
| [`api`](../packages/api/README.md)         | Typed clients for the Sitecore APIs, in the browser and on a server. It replaces `xmc` and `ai`.             |
| [`core`](../packages/core/README.md)       | Internal. The messaging that the client and the host share.                                                  |
| [`codemod`](../packages/codemod/README.md) | Rewrites the code of an app from 0.x to 1.0.                                                                 |

## Generated reference

The [`core-sdk`](core-sdk/README.md) and [`client`](client/README.md) folders are generated from the source code with `pnpm generate:docs` (TypeDoc). Don't edit them by hand. They cover core and client 1.0. The API package's reference is its [README](../packages/api/README.md) and the type declarations that come with it.

The reference for `xmc` and `ai` 0.x, including the `experimental_XMC` server client, is on the [`release/0.x` branch](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x/docs).
