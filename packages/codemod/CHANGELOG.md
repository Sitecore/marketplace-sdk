# @sitecore-marketplace-sdk/codemod

## 1.0.0-next.0

### Major Changes

- 1bbfc09: New package: `npx @sitecore-marketplace-sdk/codemod v1 ./src` rewrites an app's code from SDK 0.x to client, core and api 1.0. Run it before you upgrade the SDK packages. It rewrites what it can do safely (events to `on()` and `watch()`, results to data and `try`/`catch`, `emitRouteEvent()` to `setRoute()`, the renamed types and fields, and the `xmc` and `ai` calls to the typed client of `@sitecore-marketplace-sdk/api`) and marks the rest with a `// TODO(v1)` comment that says what to do. See the package README for every rule, and [Migrating to v1](https://github.com/Sitecore/marketplace-sdk/blob/main/docs/migrating-to-v1.md#before-you-start) for the steps it leaves to you.
