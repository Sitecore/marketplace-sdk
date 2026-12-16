[**@sitecore-marketplace-sdk/core**](../README.md)

***

[@sitecore-marketplace-sdk/core](../README.md) / IFramePermission

# Interface: IFramePermission

Defined in: [packages/core/src/shared-types.ts:180](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L180)

Represents iframe permission settings for sandbox and allow attributes.

## Properties

### allow?

> `optional` **allow?**: `string`[]

Defined in: [packages/core/src/shared-types.ts:184](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L184)

Array of allow permissions (e.g., "clipboard-write", "clipboard-read")

***

### sandbox?

> `optional` **sandbox?**: `string`[]

Defined in: [packages/core/src/shared-types.ts:182](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/core/src/shared-types.ts#L182)

Array of sandbox permissions (e.g., "allow-popups", "allow-popups-to-escape-sandbox")
