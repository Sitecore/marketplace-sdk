[**@sitecore-marketplace-sdk/client**](../README.md)

***

[@sitecore-marketplace-sdk/client](../README.md) / JsonPrimitive

# Type Alias: JsonPrimitive

> **JsonPrimitive** = `string` \| `number` \| `boolean` \| `null`

Defined in: packages/core/dist/index.d.ts:760

Shared URL state contract used by the host SDK and the client SDK.

Wire format: `<version><encoding>.<payload>`
- `1z.` payload = base64url(zlib-deflate(utf8(JSON))) (RFC 1950, RFC 4648 §5 without padding)
- `1j.` payload = base64url(utf8(JSON)), used when it's shorter

The JSON is plain JSON: objects, arrays, strings, finite numbers, booleans and `null`, nested at
most URL\_STATE\_MAX\_DEPTH levels. Decoders treat anything else, anything over the limits,
an unknown version and any malformed input as "no state".

Base64url and compression only make the value compact and URL-safe. They are not encryption:
URL state is readable by anyone with the link.
