[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [Xmapp](../README.md) / Permissions

# Type Alias: Permissions

> **Permissions** = `object`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:726](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L726)

The access rights of the current user to the site.

## Properties

### canAdmin?

> `optional` **canAdmin?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:731](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L731)

If set to true, canAdmin gives you admin rights. Being an admin means that you control access permissions for other users. The Administer access right requires Read and Write access rights.
Example value: False

***

### canCreate?

> `optional` **canCreate?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:741](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L741)

If set to true, canCreate gives you permission to create entities.
Example value: False

***

### canDelete?

> `optional` **canDelete?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:746](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L746)

If set to true, canDelete gives you permission to delete entities.
Example value: False

***

### canDuplicate?

> `optional` **canDuplicate?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:766](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L766)

If set to true, canDuplicate gives you permission to duplicate entities.
Example value: False

***

### canPublish?

> `optional` **canPublish?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:761](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L761)

If set to true, canPublish gives you permission to publish sites in this environment.
Example value: False

***

### canRead?

> `optional` **canRead?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:756](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L756)

If set to true, canRead gives you permission to see entities, including all their parameters.
Example value: False

***

### canRename?

> `optional` **canRename?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:751](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L751)

If set to true, canRename gives you permission to rename entities.
Example value: False

***

### canWrite?

> `optional` **canWrite?**: `boolean`

Defined in: [packages/xmc/src/client-xmapp/types.gen.ts:736](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/types.gen.ts#L736)

If set to true, canWrite gives you permission to edit values. The canWrite access right requires the canRead access right.
Example value: False
