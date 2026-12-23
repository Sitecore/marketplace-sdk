[**@sitecore-marketplace-sdk/xmc**](../../../../README.md)

***

[@sitecore-marketplace-sdk/xmc](../../../../README.md) / [experimental\_Agent](../README.md) / Template

# Type Alias: Template

> **Template** = `object`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4892](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4892)

Template

## Properties

### additionalFields?

> `optional` **additionalFields?**: \{\[`key`: `string`\]: `string`; \} \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5006](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5006)

Additionalfields

The additional key-value metadata fields associated with this template.

***

### archived?

> `optional` **archived?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4960](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4960)

Archived

Whether the template is archived.

***

### clientKey?

> `optional` **clientKey?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4904](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4904)

Clientkey

The client key associated with the template.

***

### createdAt?

> `optional` **createdAt?**: [`OffsetDateTime`](OffsetDateTime.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4964](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4964)

The timestamp indicating when the template was created.

***

### createdByEmail?

> `optional` **createdByEmail?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4976](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4976)

Createdbyemail

The email of the user who created the template.

***

### createdByRef?

> `optional` **createdByRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4970](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4970)

Createdbyref

The reference ID of the user who created the template.

***

### customTemplate?

> `optional` **customTemplate?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5044](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5044)

Customtemplate

Whether this template is a custom template.

***

### defaultTemplate?

> `optional` **defaultTemplate?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5032](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5032)

Defaulttemplate

Whether this template is the default template.

***

### definition?

> `optional` **definition?**: `string` \| [`AudienceDefinition`](AudienceDefinition.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4898](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4898)

Definition

The template definition content. For AUDIENCE type templates, this is a structured AudienceDefinition object serialised as JSON; for all other types it is a plain string, such as JavaScript source.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4926](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4926)

Description

The description of the template.

***

### friendlyId?

> `optional` **friendlyId?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4982](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4982)

Friendlyid

The unique human-readable identifier for this template. Lowercase letters, digits, and underscores only.

***

### href?

> `optional` **href?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4910](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4910)

Href

The hyperlink reference associated with the template.

***

### icon?

> `optional` **icon?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4996](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4996)

Icon

The icon identifier for display in the editor.

***

### modifiedAt?

> `optional` **modifiedAt?**: [`OffsetDateTime`](OffsetDateTime.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4942](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4942)

The timestamp indicating when the template was last modified.

***

### modifiedByEmail?

> `optional` **modifiedByEmail?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4938](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4938)

Modifiedbyemail

The email of the user who last modified the template.

***

### modifiedByRef?

> `optional` **modifiedByRef?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4932](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4932)

Modifiedbyref

The reference ID of the user who last modified the template.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4920](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4920)

Name

The name of the template.

***

### ref?

> `optional` **ref?**: [`UuidModel`](UuidModel.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4914](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4914)

The reference ID associated with the template.

***

### render?

> `optional` **render?**: `boolean` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5026](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5026)

Render

Whether the template should be rendered.

***

### revision?

> `optional` **revision?**: `number` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4948](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4948)

Revision

The revision number of the template.

***

### revisionComment?

> `optional` **revisionComment?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4954](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4954)

Revisioncomment

The comment associated with the current revision of the template.

***

### revisions?

> `optional` **revisions?**: [`Link`](Link.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5000](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5000)

The HAL link to the revision history of this template.

***

### status?

> `optional` **status?**: [`StatusEnum`](StatusEnum.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4990](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4990)

The current lifecycle status of this template.

***

### tags?

> `optional` **tags?**: `string`[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5038](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5038)

Tags

Tags associated with this template.

***

### templateElements?

> `optional` **templateElements?**: [`TemplateElement`](TemplateElement.md)[] \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5014](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5014)

Templateelements

The configurable element slots within this template.

***

### transpiledDefinition?

> `optional` **transpiledDefinition?**: `string` \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5020](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5020)

Transpileddefinition

The compiled or transpiled form of the definition, populated after processing.

***

### type?

> `optional` **type?**: [`TypeEnum`](TypeEnum.md)

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:4986](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L4986)

The type of the template, which determines how the template definition is processed.

***

### valueType?

> `optional` **valueType?**: [`FieldValueType`](FieldValueType.md) \| `null`

Defined in: [packages/xmc/src/experimental/client-agent/types.gen.ts:5048](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/experimental/client-agent/types.gen.ts#L5048)

The type of value this template expects.
