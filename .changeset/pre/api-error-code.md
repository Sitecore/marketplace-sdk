---
'@sitecore-marketplace-sdk/core': minor
---

New error code `API_ERROR`: a Sitecore API answered a call with an HTTP error status. `@sitecore-marketplace-sdk/api` raises it, as an `APIError`. Nothing in core or in the client raises it.
