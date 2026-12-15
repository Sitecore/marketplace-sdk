[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / HostUserInfo

# Interface: HostUserInfo

Defined in: [packages/client/src/sdk-types.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L31)

The signed-in user, as the host knows them: the claims of the user's Sitecore Cloud identity.
Every field is optional; a host sends the claims it has.

## Properties

### address?

> `optional` **address?**: `string`

Defined in: [packages/client/src/sdk-types.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L49)

***

### birthdate?

> `optional` **birthdate?**: `string`

Defined in: [packages/client/src/sdk-types.ts:44](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L44)

***

### email?

> `optional` **email?**: `string`

Defined in: [packages/client/src/sdk-types.ts:41](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L41)

***

### email\_verified?

> `optional` **email\_verified?**: `boolean`

Defined in: [packages/client/src/sdk-types.ts:42](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L42)

***

### family\_name?

> `optional` **family\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:34](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L34)

***

### gender?

> `optional` **gender?**: `string`

Defined in: [packages/client/src/sdk-types.ts:43](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L43)

***

### given\_name?

> `optional` **given\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:33](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L33)

***

### https://auth.sitecorecloud.io/claims/org\_display\_name?

> `optional` **https://auth.sitecorecloud.io/claims/org\_display\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:57](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L57)

***

### https://auth.sitecorecloud.io/claims/org\_id?

> `optional` **https://auth.sitecorecloud.io/claims/org\_id?**: `string`

Defined in: [packages/client/src/sdk-types.ts:55](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L55)

***

### https://auth.sitecorecloud.io/claims/org\_name?

> `optional` **https://auth.sitecorecloud.io/claims/org\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L56)

***

### https://auth.sitecorecloud.io/claims/org\_type?

> `optional` **https://auth.sitecorecloud.io/claims/org\_type?**: `string`

Defined in: [packages/client/src/sdk-types.ts:58](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L58)

***

### https://auth.sitecorecloud.io/claims/roles?

> `optional` **https://auth.sitecorecloud.io/claims/roles?**: `string`[]

Defined in: [packages/client/src/sdk-types.ts:61](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L61)

***

### https://auth.sitecorecloud.io/claims/tenant\_id?

> `optional` **https://auth.sitecorecloud.io/claims/tenant\_id?**: `string`

Defined in: [packages/client/src/sdk-types.ts:59](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L59)

***

### https://auth.sitecorecloud.io/claims/tenant\_name?

> `optional` **https://auth.sitecorecloud.io/claims/tenant\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:60](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L60)

***

### locale?

> `optional` **locale?**: `string`

Defined in: [packages/client/src/sdk-types.ts:46](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L46)

***

### middle\_name?

> `optional` **middle\_name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L35)

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/client/src/sdk-types.ts:32](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L32)

***

### nickname?

> `optional` **nickname?**: `string`

Defined in: [packages/client/src/sdk-types.ts:36](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L36)

***

### phone\_number?

> `optional` **phone\_number?**: `string`

Defined in: [packages/client/src/sdk-types.ts:47](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L47)

***

### phone\_number\_verified?

> `optional` **phone\_number\_verified?**: `boolean`

Defined in: [packages/client/src/sdk-types.ts:48](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L48)

***

### picture?

> `optional` **picture?**: `string`

Defined in: [packages/client/src/sdk-types.ts:39](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L39)

***

### preferred\_username?

> `optional` **preferred\_username?**: `string`

Defined in: [packages/client/src/sdk-types.ts:37](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L37)

***

### profile?

> `optional` **profile?**: `string`

Defined in: [packages/client/src/sdk-types.ts:38](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L38)

***

### sc\_org\_region?

> `optional` **sc\_org\_region?**: `string`

Defined in: [packages/client/src/sdk-types.ts:53](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L53)

The region of the user's organization

***

### sc\_sys\_id?

> `optional` **sc\_sys\_id?**: `string`

Defined in: [packages/client/src/sdk-types.ts:54](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L54)

***

### sub?

> `optional` **sub?**: `string`

Defined in: [packages/client/src/sdk-types.ts:51](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L51)

***

### updated\_at?

> `optional` **updated\_at?**: `string`

Defined in: [packages/client/src/sdk-types.ts:50](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L50)

***

### website?

> `optional` **website?**: `string`

Defined in: [packages/client/src/sdk-types.ts:40](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L40)

***

### zoneinfo?

> `optional` **zoneinfo?**: `string`

Defined in: [packages/client/src/sdk-types.ts:45](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/client/src/sdk-types.ts#L45)
