---
'@sitecore-marketplace-sdk/core': major
'@sitecore-marketplace-sdk/client': major
---

Node.js 22 or later, fewer dependencies, and types that resolve in every TypeScript module mode.

- **Node.js 22 or later.** `engines.node` is now `>=22` on both packages. The client said `>=16` and core said nothing. Node.js 20 reached end of life in April 2026. Installing on an older Node.js prints a warning with npm and pnpm, and fails with Yarn 1 or when `engine-strict` is set. The browser bundles are unchanged; at run time only apps that load the SDK on a server need Node.js 22.
- **Fewer installed packages.** Core no longer depends on `uuid`. Message IDs come from `crypto.randomUUID()`, with `crypto.getRandomValues()` as the fallback on pages that aren't served over HTTPS. `tslib` is no longer a dependency of core or the client; neither imported it.
- **Types.** `exports` lists `types` first, with `index.d.ts` for `import` and `index.d.cts` for `require`. Each is a single file, so `node16`, `nodenext` and `bundler` resolution all find the right types. The exported types are the same as before. The other `dist/*.d.ts` files are gone, so a deep import such as `@sitecore-marketplace-sdk/core/dist/types` no longer resolves; import from the package root.
- **Core range.** The client depends on core with a caret range instead of one exact version.

What an app checks before it upgrades is in [Migrating to v1, before you start](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#before-you-start).
