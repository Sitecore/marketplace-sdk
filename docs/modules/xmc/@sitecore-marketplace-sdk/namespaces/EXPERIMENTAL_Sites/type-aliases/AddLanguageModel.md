[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Sites](../README.md) / AddLanguageModel

# Type Alias: AddLanguageModel

> **AddLanguageModel** = `object`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:26](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L26)

## Properties

### charset?

> `optional` **charset?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:31](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L31)

The character encoding, that specifies how characters are represented in a document or web page.
Example value: iso-8859-1

***

### codePage?

> `optional` **codePage?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:36](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L36)

Code Page
Example value: 65001

***

### customCode?

> `optional` **customCode?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:41](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L41)

If you wish to support a nonstandard country or region code, you can provide a custom language code.
Example value: en-EU

***

### database?

> `optional` **database?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:46](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L46)

Database
Example value: master

***

### encoding?

> `optional` **encoding?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:51](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L51)

Encoding
Example value: utf-8

***

### fallbackLanguage?

> `optional` **fallbackLanguage?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:71](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L71)

If you wish to configure fallback for the new language, add the ISO language code for the fallback language.
Example value: en

***

### languageCode

> **languageCode**: `string`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L56)

The ISO code for the language.
Example value: en

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:61](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L61)

The name that will be used for the language.
Example value: en-US

***

### regionCode?

> `optional` **regionCode?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:66](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L66)

The regional ISO code of the language. Example values: US for the USA, or DK for Denmark.
Example value: US

***

### spellChecker?

> `optional` **spellChecker?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-sites/types.gen.ts:76](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-sites/types.gen.ts#L76)

A reference to the dictionary file name that you want to use to spellcheck in the new language.
Example value: en-US.tdf
