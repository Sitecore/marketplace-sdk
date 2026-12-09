# Sitecore Marketplace SDK: core package

`@sitecore-marketplace-sdk/core` is the messaging layer that a Marketplace app and its host share. The client SDK in the app and the host SDK in the Sitecore product both build on it. They exchange messages with the browser's [postMessage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage).

It is an internal package: apps don't use it directly. The client installs it and re-exports what apps need from it, such as `CoreError`, `ErrorCode`, `isCoreError` and the context types. This README is for contributors, and for anyone who needs to know how an app and its host talk.

## What it does

- **Handshake.** The first exchange between the two sides. The client sends its handshake protocol and its SDK name and version; a host on protocol 2 answers with its own and with the list of actions it supports, its capabilities. A side that sends no protocol counts as protocol 1.
- **Requests and responses.** One side sends a request that names an action, and the other side answers with the same message ID. A request that gets no answer within its time limit, 30 seconds by default, fails with `TIMEOUT`.
- **Events.** One side tells the other that something happened, and nothing is answered.
- **Origin checks.** Messages are exchanged only with pages on `https:`, or on `http:` on your own machine (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`). A client that is given no origin accepts a host on the production Sitecore domains (`SITECORE_ORIGINS`).
- **Errors.** Every failure is a `CoreError` with a `code`. For the codes this version knows, it also has a `suggestion` and a `docsUrl`, which links to the code's section of the [error reference](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/errors.md).
- **Logging.** `createLogger({ debug, logger })`: warnings and errors by default, everything with `debug: true`. The client and the API package log through it, so one `debug` switch controls them.
- **URL state.** The format the host and the client share for the state an app saves in the host URL.

## Messages

The message types are in [`src/types.ts`](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/types.ts): handshake, request, response and event. Every message carries an `id`, a `type`, a `timestamp` and a `source`. `RequestMessage.action` in that file says how a request names its action: `<key>:query` or `<key>:mutation` for a query or a mutation, and the plain action, such as `pages.getValue`, for a direct method. The names on the wire never change within a major version: deployed apps and hosts depend on them.

## Prerequisites

- Node.js 22 or later.

## Installation

You don't install `core` yourself: it comes with `@sitecore-marketplace-sdk/client` and `@sitecore-marketplace-sdk/api`.

## License

This package is part of the Sitecore Marketplace SDK, licensed under the Apache 2.0 License. Refer to the [LICENSE](LICENSE.MD) file in this package.
