[**@sitecore-marketplace-sdk/xmc**](../README.md)

***

[@sitecore-marketplace-sdk/xmc](../README.md) / QueryMap

# Interface: QueryMap

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:220

## Properties

### application.context

> **application.context**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:236

#### params

> **params**: `void`

#### response

> **response**: `ApplicationContext`

#### subscribe

> **subscribe**: `false`

***

### host.route

> **host.route**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:246

#### params

> **params**: `void`

#### response

> **response**: `string`

#### subscribe

> **subscribe**: `false`

***

### host.state

> **host.state**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:226

#### params

> **params**: `void`

#### response

> **response**: `XmcXmAppsHostState` \| `XmcPagesContextViewHostState` \| `null`

#### subscribe

> **subscribe**: `true`

***

### host.user

> **host.user**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:221

#### params

> **params**: `void`

#### response

> **response**: `UserInfo`

#### subscribe

> **subscribe**: `false`

***

### pages.context

> **pages.context**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:231

#### params

> **params**: `void`

#### response

> **response**: `PagesContext`

#### subscribe

> **subscribe**: `true`

***

### site.context

> **site.context**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:241

#### params

> **params**: `void`

#### response

> **response**: `SiteContext`

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.assetsGetAssetInformation

> **xmc.agent.assetsGetAssetInformation**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:160](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L160)

Retrieves the details of a specific digital asset by specifying its ID.

#### params

> **params**: `Options`\<[`AssetsGetAssetInformationData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetsGetAssetInformationData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`AssetInformationResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetInformationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: AssetInformationResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.assetsSearchAssets

> **xmc.agent.assetsSearchAssets**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:153](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L153)

Searches for digital assets such as videos, images, and documents using query terms, file types, or tags.

*Limitations**

- Asset search results are limited to a maximum of 10 items per request.
- This endpoint doesn't support pagination. Parameters such as `pageNumber`, `pageSize`, and `continuationToken` are ignored.
- The response does not include pagination metadata such as `totalCount` or `next`.

#### params

> **params**: `Options`\<[`AssetsSearchAssetsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetsSearchAssetsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`AssetSearchResultModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetSearchResultModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: AssetSearchResultModel\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.brandContextsGetBrandContext

> **xmc.agent.brandContextsGetBrandContext**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:232](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L232)

Retrieves a brand context's metadata and its complete nested folder or file tree index. No document content is included.

#### params

> **params**: `Options`\<[`BrandContextsGetBrandContextData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandContextsGetBrandContextData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetBrandContextResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBrandContextResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetBrandContextResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.brandContextsGetBrandContextItems

> **xmc.agent.brandContextsGetBrandContextItems**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:239](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L239)

Retrieves specific files or folders from a brand context in a single batched call. File responses include Markdown content. Between 1 and 50 unique IDs per call. A single failed item is returned with `fetchStatus` is `failed` and the upstream error message in `fetchStatusMessage` rather than failing the whole batch. The response carries requested, succeeded, or failed completeness counts alongside the data array.

#### params

> **params**: `Options`\<[`BrandContextsGetBrandContextItemsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandContextsGetBrandContextItemsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`BrandContextBatchGetResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandContextBatchGetResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: BrandContextBatchGetResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.brandContextsListBrandContexts

> **xmc.agent.brandContextsListBrandContexts**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:225](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L225)

Retrieves all brand contexts available within an organization. Returns metadata only; document content is not included.

#### params

> **params**: `Options`\<[`BrandContextsListBrandContextsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandContextsListBrandContextsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`ListBrandContextResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBrandContextResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: ListBrandContextResponse\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.brandkitsGetBrandkitById

> **xmc.agent.brandkitsGetBrandkitById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:218](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L218)

Retrieves a brand kit by ID, including its sections and associated fields (subsections).

#### params

> **params**: `Options`\<[`BrandkitsGetBrandkitByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandkitsGetBrandkitByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetBrandKitResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBrandKitResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetBrandKitResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.brandkitsListBrandkits

> **xmc.agent.brandkitsListBrandkits**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:211](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L211)

Retrieves all brand kits available within an organization.

#### params

> **params**: `Options`\<[`BrandkitsListBrandkitsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BrandkitsListBrandkitsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`ListBrandKitResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBrandKitResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: ListBrandKitResponse\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.componentsGetComponent

> **xmc.agent.componentsGetComponent**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:140](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L140)

Retrieves the details of a specific component, including its ID, name, and datasource options.

#### params

> **params**: `Options`\<[`ComponentsGetComponentData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentsGetComponentData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ComponentResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.componentsListComponents

> **xmc.agent.componentsListComponents**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L133)

Retrieves a list of components available for a specific site, including both built-in components and custom components that can be used on pages.

#### params

> **params**: `Options`\<[`ComponentsListComponentsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentsListComponentsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ComponentsResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentsResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ComponentsResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.componentsSearchComponentDatasources

> **xmc.agent.componentsSearchComponentDatasources**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:126](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L126)

Searches for available datasources that can be used with a specific component. This helps you find existing content to use as datasources.

#### params

> **params**: `Options`\<[`ComponentsSearchComponentDatasourcesData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentsSearchComponentDatasourcesData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SearchResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SearchResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SearchResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.contentGetContentItemById

> **xmc.agent.contentGetContentItemById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:98](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L98)

Retrieves the details of a specific content item by specifying its ID.

#### params

> **params**: `Options`\<[`ContentGetContentItemByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentGetContentItemByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ContentItemResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentItemResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ContentItemResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.contentGetContentItemByPath

> **xmc.agent.contentGetContentItemByPath**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L105)

Retrieves the details of a content item by specifying its path in the content tree.

#### params

> **params**: `Options`\<[`ContentGetContentItemByPathData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentGetContentItemByPathData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ContentItemResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentItemResponse.md) \| \{\[`key`: `string`\]: `unknown`; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: ContentItemResponse \| \{ \[key: string\]: unknown; \}; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.contentListAvailableInsertoptions

> **xmc.agent.contentListAvailableInsertoptions**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:112](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L112)

Retrieves a list of content templates that can be inserted as child items under the specified parent item.

#### params

> **params**: `Options`\<[`ContentListAvailableInsertoptionsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentListAvailableInsertoptionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`InsertOptionModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/InsertOptionModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: InsertOptionModel\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.contentListReferrers

> **xmc.agent.contentListReferrers**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:119](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L119)

Retrieves the items that reference the specified content item, so you can identify what may be affected before changing it.

#### params

> **params**: `Options`\<[`ContentListReferrersData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentListReferrersData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ReferrersResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ReferrersResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ReferrersResponse; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.environmentsListLanguages

> **xmc.agent.environmentsListLanguages**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:167](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L167)

Retrieves all languages available.

#### params

> **params**: `Options`\<[`EnvironmentsListLanguagesData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/EnvironmentsListLanguagesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`LanguageModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/LanguageModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: LanguageModel\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.flowsGetFlowDefinition

> **xmc.agent.flowsGetFlowDefinition**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:197](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L197)

Retrieves a specific flow definition (A/B/n test or personalization) on a page, including the structure, variants, and configuration details.

#### params

> **params**: `Options`\<[`FlowsGetFlowDefinitionData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/FlowsGetFlowDefinitionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `object` & [`ExperimentFlowResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentFlowResponse.md) \| `object` & [`ExperienceFlowResponseV2`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperienceFlowResponseV2.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: (\{ subtype: "EXPERIMENT"; \} & ExperimentFlowResponse) \| (\{ subtype: "EXPERIENCE"; \} & ExperienceFlowResponseV2); error: undefined; \} \| \{ ...; \}) & \{ ...; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.flowsGetVariant

> **xmc.agent.flowsGetVariant**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:204](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L204)

Retrieves the details of a specific A/B/n test or personalization variant, including its datasource and components.

#### params

> **params**: `Options`\<[`FlowsGetVariantData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/FlowsGetVariantData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`VariantInfoResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/VariantInfoResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: VariantInfoResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.flowsListFlowDefinitionsByPage

> **xmc.agent.flowsListFlowDefinitionsByPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:190](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L190)

Retrieves all flow definitions (both A/B/n tests and  personalizations) for a specific page, including the structure, variants, and configuration details.

#### params

> **params**: `Options`\<[`FlowsListFlowDefinitionsByPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/FlowsListFlowDefinitionsByPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: ([`ExperienceFlowResponseV2`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperienceFlowResponseV2.md) \| [`ExperimentFlowResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentFlowResponse.md))[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: (ExperienceFlowResponseV2 \| ExperimentFlowResponse)\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ ...; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.getBriefById

> **xmc.agent.getBriefById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:267](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L267)

Retrieves a specific brief by its ID, including its fields, type reference, and metadata.

#### params

> **params**: `Options`\<[`GetBriefByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBriefByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetBriefResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBriefResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetBriefResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.getBriefTypeById

> **xmc.agent.getBriefTypeById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:260](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L260)

Retrieves a specific brief type by its ID, including its field definitions and metadata.

#### params

> **params**: `Options`\<[`GetBriefTypeByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBriefTypeByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetBriefTypeResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetBriefTypeResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetBriefTypeResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.jobsGetJob

> **xmc.agent.jobsGetJob**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:274](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L274)

Retrieves the details of a specific job.

#### params

> **params**: `Options`\<[`JobsGetJobData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/JobsGetJobData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.jobsListOperations

> **xmc.agent.jobsListOperations**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:281](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L281)

Retrieves a list of actions associated with a specific job ID, including operation type, status, and timestamps, to support tracing and potential reversion of those actions.

#### params

> **params**: `Options`\<[`JobsListOperationsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/JobsListOperationsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.listBriefs

> **xmc.agent.listBriefs**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:253](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L253)

Retrieves a list of briefs in your organization.

#### params

> **params**: `Options`\<[`ListBriefsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBriefsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`ListBriefsResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBriefsResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ListBriefsResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.listBriefTypes

> **xmc.agent.listBriefTypes**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:246](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L246)

Retrieves a list of available brief types, including their metadata and field definitions such as field types, labels, validation rules, and other information used by AI when generating briefs.

#### params

> **params**: `Options`\<[`ListBriefTypesData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBriefTypesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`ListBriefTypesResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListBriefTypesResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ListBriefTypesResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetAllowedComponentsByPlaceholder

> **xmc.agent.pagesGetAllowedComponentsByPlaceholder**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L91)

Retrieves the list of components that can be added to a placeholder on a page. This helps ensure that only compatible components are used in each placeholder.

#### params

> **params**: `Options`\<[`PagesGetAllowedComponentsByPlaceholderData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetAllowedComponentsByPlaceholderData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ComponentShortInfo`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentShortInfo.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: ComponentShortInfo\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetComponentsOnPage

> **xmc.agent.pagesGetComponentsOnPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L35)

Retrieves the components on a page.

#### params

> **params**: `Options`\<[`PagesGetComponentsOnPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetComponentsOnPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetPageComponentsResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetPageComponentsResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetPageComponentsResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPage

> **xmc.agent.pagesGetPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:84](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L84)

Retrieves the details about a page including its ID, name, and path location. This endpoint provides the information you need to understand and modify the page's structure.

#### params

> **params**: `Options`\<[`PagesGetPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetPageResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetPageResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetPageResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPageHtml

> **xmc.agent.pagesGetPageHtml**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:63](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L63)

Retrieves the HTML for a specific page. This endpoint returns the raw HTML of the page as it would appear in the browser.

#### params

> **params**: `Options`\<[`PagesGetPageHtmlData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPageHtmlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageHtmlResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PageHtmlResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageHtmlResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPagePathByLiveUrl

> **xmc.agent.pagesGetPagePathByLiveUrl**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L49)

Resolves a public live URL to its corresponding page in Sitecore. Use this endpoint when you know the URL of a published page and need to identify the page behind it.

#### params

> **params**: `Options`\<[`PagesGetPagePathByLiveUrlData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPagePathByLiveUrlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PagePathByLiveUrlResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagePathByLiveUrlResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PagePathByLiveUrlResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPagePreviewUrl

> **xmc.agent.pagesGetPagePreviewUrl**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:70](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L70)

Retrieves the preview URL for a specific page.

#### params

> **params**: `Options`\<[`PagesGetPagePreviewUrlData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPagePreviewUrlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GetPagePreviewUrlResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GetPagePreviewUrlResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GetPagePreviewUrlResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPageScreenshot

> **xmc.agent.pagesGetPageScreenshot**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L56)

Captures and returns a base64-encoded screenshot of a page.

#### params

> **params**: `Options`\<[`PagesGetPageScreenshotData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPageScreenshotData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageScreenshotResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PageScreenshotResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageScreenshotResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesGetPageTemplateById

> **xmc.agent.pagesGetPageTemplateById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:77](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L77)

Retrieves the details of a specific page template, including its fields and settings. Use this endpoint to understand the structure and available fields of a template before creating a page.

#### params

> **params**: `Options`\<[`PagesGetPageTemplateByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesGetPageTemplateByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageTemplateResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PageTemplateResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageTemplateResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.pagesSearchSite

> **xmc.agent.pagesSearchSite**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:42](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L42)

Searches for all  pages in a specific site using a search term that matches page titles and content. The response returns the matching pages with their details including the page ID, path, and name.

#### params

> **params**: `Options`\<[`PagesSearchSiteData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesSearchSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageSearchItemModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PageSearchItemModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageSearchItemModel\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.personalizationGetConditionTemplateById

> **xmc.agent.personalizationGetConditionTemplateById**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:295](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L295)

Retrieves a condition template by ID including its parameters for creating a personalization variant on a page.

#### params

> **params**: `Options`\<[`PersonalizationGetConditionTemplateByIdData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationGetConditionTemplateByIdData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Template`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/Template.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Template; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.personalizationGetConditionTemplates

> **xmc.agent.personalizationGetConditionTemplates**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:288](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L288)

Retrieves all available condition templates for personalization.

#### params

> **params**: `Options`\<[`PersonalizationGetConditionTemplatesData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationGetConditionTemplatesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Template`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/Template.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Template\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.personalizationGetPersonalizationVersionsByPage

> **xmc.agent.personalizationGetPersonalizationVersionsByPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:183](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L183)

Retrieves all personalization variants defined for a specific page, including IDs, names, creation dates, and associated variants.

#### params

> **params**: `Options`\<[`PersonalizationGetPersonalizationVersionsByPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationGetPersonalizationVersionsByPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PersonalizationVariantDetailModelV2`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationVariantDetailModelV2.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PersonalizationVariantDetailModelV2\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ ...; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.personalizationGetPersonalizationVersionsByPageV1

> **xmc.agent.personalizationGetPersonalizationVersionsByPageV1**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:176](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L176)

Retrieves all personalization versions configured for a specific page, including their targeting rules and content variations.

*Note:** This endpoint is maintained for backward compatibility and will be deprecated and removed on August 4, 2026. Use the [List personalization variants by page v2 endpoint](https://api-docs.sitecore.com/sai/agent-api/personalization/personalization-get_personalization_versions_by_page) going forward.

#### params

> **params**: `Options`\<[`PersonalizationGetPersonalizationVersionsByPageV1Data`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationGetPersonalizationVersionsByPageV1Data.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PersonalizationVariantDetailModelV1`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationVariantDetailModelV1.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PersonalizationVariantDetailModelV1\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ ...; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.sitesGetAllPagesBySite

> **xmc.agent.sitesGetAllPagesBySite**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L21)

Retrieves a list of pages for a specific site, including each page's ID and path. You can optionally filter the pages by language.

#### params

> **params**: `Options`\<[`SitesGetAllPagesBySiteData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SitesGetAllPagesBySiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PageModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageModel\[\]; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.sitesGetSiteDetails

> **xmc.agent.sitesGetSiteDetails**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L14)

Retrieves the details of a specific site including its  ID, name, and root path.

#### params

> **params**: `Options`\<[`SitesGetSiteDetailsData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SitesGetSiteDetailsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SiteInformationResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SiteInformationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteInformationResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.sitesGetSiteIdFromItem

> **xmc.agent.sitesGetSiteIdFromItem**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L28)

Retrieves the site ID associated with a specific item ID. This is useful for determining which site an item belongs to.

#### params

> **params**: `Options`\<[`SitesGetSiteIdFromItemData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SitesGetSiteIdFromItemData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SiteIdFromItemResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SiteIdFromItemResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteIdFromItemResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.sitesGetSitesList

> **xmc.agent.sitesGetSitesList**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L7)

Retrieves a list of available sites with their basic information including name, display name, and URL.

#### params

> **params**: `Options`\<[`SitesGetSitesListData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SitesGetSitesListData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`ListSitesResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ListSitesResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ListSitesResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.contentTransfer.consumeFile

> **xmc.contentTransfer.consumeFile**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L21)

Starts consuming a `.raif` file in the specified database.

#### params

> **params**: `Options`\<[`ConsumeFileData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/ConsumeFileData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.contentTransfer.getBlobState

> **xmc.contentTransfer.getBlobState**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L28)

Retrieves the status of a consumed `.raif` file.

#### params

> **params**: `Options`\<[`GetBlobStateData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/GetBlobStateData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `details?`: \{\[`key`: `string`\]: `unknown`; \}; `status?`: `string`; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ status?: string \| undefined; details?: \{ \[key: string\]: unknown; \} \| undefined; \}; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.contentTransfer.getChunk

> **xmc.contentTransfer.getChunk**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L14)

Retrieves the specified chunk from the specified chunk set in the Source environment.

#### params

> **params**: `Options`\<[`GetChunkData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/GetChunkData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `Blob` \| `File`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Blob \| File; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.contentTransfer.getContentTransferStatus

> **xmc.contentTransfer.getContentTransferStatus**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L7)

Gets the status of the created content transfer by transfer ID.

#### params

> **params**: `Options`\<[`GetContentTransferStatusData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/GetContentTransferStatusData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `ChunkSetsMetadata`: `object`[]; `State`: `string`; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ State: string; ChunkSetsMetadata: \{ ChunkSetId: string; ChunkCount: number; TotalItemCount: number; \}\[\]; \}; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.getLivePageState

> **xmc.pages.getLivePageState**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L49)

Checks if the requested page is published to Edge.

#### params

> **params**: `Options`\<[`GetLivePageStateData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/GetLivePageStateData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.listPageVariants

> **xmc.pages.listPageVariants**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:42](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L42)

Fetches the identifiers of currently active personalization variants for a page.

#### params

> **params**: `Options`\<[`ListPageVariantsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/ListPageVariantsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `string`[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.retrieveInsertOptions

> **xmc.pages.retrieveInsertOptions**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L28)

Fetches the list of possible templates which are compatible insert options for a page.

#### params

> **params**: `Options`\<[`RetrieveInsertOptionsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/RetrieveInsertOptionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageInsertOption`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageInsertOption.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageInsertOption\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.retrievePage

> **xmc.pages.retrievePage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L7)

Fetches information about a page (including statistics, template, layout, publishing and workflow information).

#### params

> **params**: `Options`\<[`RetrievePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/RetrievePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Page`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/Page.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Page; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.retrievePageState

> **xmc.pages.retrievePageState**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L14)

Fetches basic information about a page (identifier, display name and revision) and optionally workflow, layout and version data.

#### params

> **params**: `Options`\<[`RetrievePageStateData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/RetrievePageStateData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageState`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageState.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageState; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.retrievePageVersions

> **xmc.pages.retrievePageVersions**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L35)

Fetches the list of page versions.

#### params

> **params**: `Options`\<[`RetrievePageVersionsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/RetrievePageVersionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Page`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/Page.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Page\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.pages.search

> **xmc.pages.search**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L21)

Fetches a list of pages and folders whose name or display name match the search criteria, while applying filters and language options.

#### params

> **params**: `Options`\<[`SearchData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/SearchData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`PagesSearchResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PagesSearchResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PagesSearchResult; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.search.getConfigs

> **xmc.search.getConfigs**: `object`

Defined in: [packages/xmc/src/client-search/augmentation.gen.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-search/augmentation.gen.ts#L7)

Retrieve all search configurations for the authenticated client.

#### params

> **params**: `Options`\<[`GetConfigsData`](../@sitecore-marketplace-sdk/namespaces/Search/type-aliases/GetConfigsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Config`](../@sitecore-marketplace-sdk/namespaces/Search/type-aliases/Config.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Config\[\]; error: undefined; \} \| \{ data: undefined; error: ErrorResponse; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.getEditingHosts

> **xmc.sites.getEditingHosts**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:156](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L156)

Fetches a list of editing hosts for a site.

#### params

> **params**: `Options`\<[`GetEditingHostsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/GetEditingHostsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`EditingHost`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/EditingHost.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: EditingHost\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.getFavoriteSites

> **xmc.sites.getFavoriteSites**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:49](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L49)

Fetches a list of your favorite sites

#### params

> **params**: `Options`\<[`GetFavoriteSitesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/GetFavoriteSitesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.getFavoriteSiteTemplates

> **xmc.sites.getFavoriteSiteTemplates**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L56)

Fetches a list of your favorite site templates

#### params

> **params**: `Options`\<[`GetFavoriteSiteTemplatesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/GetFavoriteSiteTemplatesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`SiteTemplate`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SiteTemplate.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteTemplate\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.getProfile

> **xmc.sites.getProfile**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:70](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L70)

Fetches the details of a profile.

#### params

> **params**: `Options`\<[`GetProfileData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/GetProfileData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`EditorProfileModel`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/EditorProfileModel.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: EditorProfileModel; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.getRenderingHosts

> **xmc.sites.getRenderingHosts**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:149](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L149)

**Deprecated:** Use GetEditingHosts endpoint instead.

Fetches a list of rendering hosts for a site.

#### params

> **params**: `Options`\<[`GetRenderingHostsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/GetRenderingHostsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`RenderingHost`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RenderingHost.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: RenderingHost\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listCollections

> **xmc.sites.listCollections**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:35](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L35)

Fetches the list of site collections in the environment, with associated details.

#### params

> **params**: `Options`\<[`ListCollectionsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListCollectionsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SiteCollection.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listCollectionSites

> **xmc.sites.listCollectionSites**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:98](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L98)

Fetches a list of sites in a site collection.

#### params

> **params**: `Options`\<[`ListCollectionSitesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListCollectionSitesData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listHosts

> **xmc.sites.listHosts**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:133](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L133)

Retrieves the list of hosts for a site.

#### params

> **params**: `Options`\<[`ListHostsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListHostsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Host.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listJobs

> **xmc.sites.listJobs**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:7](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L7)

No summary available.

#### params

> **params**: `Options`\<[`ListJobsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListJobsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Job`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Job.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Job\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listLanguages

> **xmc.sites.listLanguages**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:21](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L21)

Retrieves the list of languages added to the environment.

#### params

> **params**: `Options`\<[`ListLanguagesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListLanguagesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Language`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Language.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Language\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listPageAncestors

> **xmc.sites.listPageAncestors**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:119](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L119)

Fetches information about the ancestors of a page.

#### params

> **params**: `Options`\<[`ListPageAncestorsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListPageAncestorsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PageResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageResponse\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listPageChildren

> **xmc.sites.listPageChildren**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:126](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L126)

Fetches information about the children of a page.

#### params

> **params**: `Options`\<[`ListPageChildrenData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListPageChildrenData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PageResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageResponse\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listProfiles

> **xmc.sites.listProfiles**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:63](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L63)

Fetches a list of all profiles in the environment, with associated details.

#### params

> **params**: `Options`\<[`ListProfilesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListProfilesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`EditorProfileModel`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/EditorProfileModel.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: EditorProfileModel\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listSites

> **xmc.sites.listSites**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:77](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L77)

Fetches the list of sites in the environment, with associated details.

#### params

> **params**: `Options`\<[`ListSitesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListSitesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listSiteTemplates

> **xmc.sites.listSiteTemplates**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:163](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L163)

Gets the site templates available in the environment that can be used for creating sites. Learn more about [site templates](https://doc.sitecore.com/xmc/en/developers/xm-cloud/create-a-site-template-for-the-xm-cloud-dashboard.html).

#### params

> **params**: `Options`\<[`ListSiteTemplatesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListSiteTemplatesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`SiteTemplate`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SiteTemplate.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteTemplate\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listSupportedLanguages

> **xmc.sites.listSupportedLanguages**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:28](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L28)

Retrieves the list of languages supported by SitecoreAI, and associated data.

#### params

> **params**: `Options`\<[`ListSupportedLanguagesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListSupportedLanguagesData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`SupportedLanguage`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SupportedLanguage.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SupportedLanguage\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.listTrackedSites

> **xmc.sites.listTrackedSites**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:91](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L91)

Fetches a list of sites that use an [analytics identifier](https://doc.sitecore.com/xmc/en/users/xm-cloud/manage-personalization-and-analytics-for-sites.html).

#### params

> **params**: `Options`\<[`ListTrackedSitesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ListTrackedSitesData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveCollection

> **xmc.sites.retrieveCollection**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:42](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L42)

Fetches information about a site collection.

#### params

> **params**: `Options`\<[`RetrieveCollectionData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveCollectionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SiteCollection.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveHost

> **xmc.sites.retrieveHost**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:140](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L140)

Fetches details about a site host.

#### params

> **params**: `Options`\<[`RetrieveHostData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveHostData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Host.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveJob

> **xmc.sites.retrieveJob**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:14](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L14)

No summary available.

#### params

> **params**: `Options`\<[`RetrieveJobData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveJobData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Job`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Job.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Job; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveLocalizationStatistics

> **xmc.sites.retrieveLocalizationStatistics**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:170](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L170)

Fetches localization statistics for a site, including the number of pages in each locale.

#### params

> **params**: `Options`\<[`RetrieveLocalizationStatisticsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveLocalizationStatisticsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`LocalizationStatistics`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/LocalizationStatistics.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: LocalizationStatistics; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrievePageHierarchy

> **xmc.sites.retrievePageHierarchy**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:112](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L112)

Fetches hierarchy information about a page, including its children, ancestors, and siblings.

#### params

> **params**: `Options`\<[`RetrievePageHierarchyData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrievePageHierarchyData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageHierarchy`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PageHierarchy.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageHierarchy; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveSite

> **xmc.sites.retrieveSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:84](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L84)

Fetches information about a site.

#### params

> **params**: `Options`\<[`RetrieveSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveSiteHierarchy

> **xmc.sites.retrieveSiteHierarchy**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:105](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L105)

Fetches hierarchy information about the main page of a site, including its children, ancestors, and siblings.

#### params

> **params**: `Options`\<[`RetrieveSiteHierarchyData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveSiteHierarchyData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageHierarchy`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PageHierarchy.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageHierarchy; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveSitemapConfiguration

> **xmc.sites.retrieveSitemapConfiguration**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:177](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L177)

Fetches a [sitemap](https://doc.sitecore.com/xmc/en/developers/xm-cloud/configure-a-sitemap.html) configuration.

#### params

> **params**: `Options`\<[`RetrieveSitemapConfigurationData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveSitemapConfigurationData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SitemapConfiguration`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SitemapConfiguration.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SitemapConfiguration; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### xmc.sites.retrieveWorkflowStatistics

> **xmc.sites.retrieveWorkflowStatistics**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:184](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L184)

Fetches the workflows defined for a site, their states, and the number of pages in each state.

#### params

> **params**: `Options`\<[`RetrieveWorkflowStatisticsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RetrieveWorkflowStatisticsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`WorkflowsStatistics`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/WorkflowsStatistics.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: WorkflowsStatistics; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

#### subscribe

> **subscribe**: `false`

***

### ~~xmc.xmapp.getFavoriteSites~~

> **xmc.xmapp.getFavoriteSites**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:56](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L56)

#### ~~params~~

> **params**: `Options`\<[`GetFavoriteSitesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/GetFavoriteSitesData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches a list of your favorite sites

***

### ~~xmc.xmapp.getLivePageState~~

> **xmc.xmapp.getLivePageState**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:32](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L32)

#### ~~params~~

> **params**: `Options`\<[`GetLivePageStateData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/GetLivePageStateData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Checks if the requested page is active.

***

### ~~xmc.xmapp.getRenderingHosts~~

> **xmc.xmapp.getRenderingHosts**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:160](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L160)

#### ~~params~~

> **params**: `Options`\<[`GetRenderingHostsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/GetRenderingHostsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`RenderingHost`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RenderingHost.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: RenderingHost\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches a list of rendering hosts for a site.

***

### ~~xmc.xmapp.listCollections~~

> **xmc.xmapp.listCollections**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:40](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L40)

#### ~~params~~

> **params**: `Options`\<[`ListCollectionsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListCollectionsData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SiteCollection.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches the list of site collections in the environment, with associated details.

***

### ~~xmc.xmapp.listCollectionSites~~

> **xmc.xmapp.listCollectionSites**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:104](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L104)

#### ~~params~~

> **params**: `Options`\<[`ListCollectionSitesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListCollectionSitesData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches a list of sites in a site collection.

***

### ~~xmc.xmapp.listHosts~~

> **xmc.xmapp.listHosts**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:144](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L144)

#### ~~params~~

> **params**: `Options`\<[`ListHostsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListHostsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Host.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Retrieves the list of hosts for a site.

***

### ~~xmc.xmapp.listJobs~~

> **xmc.xmapp.listJobs**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:64](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L64)

#### ~~params~~

> **params**: `Options`\<[`ListJobsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListJobsData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`Job`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Job.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Job\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about background jobs. Returns empty array if no jobs are running.

***

### ~~xmc.xmapp.listLanguages~~

> **xmc.xmapp.listLanguages**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:8](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L8)

#### ~~params~~

> **params**: `Options`\<[`ListLanguagesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListLanguagesData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`Language`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Language.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Language\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Retrieves the list of languages added to the environment.

***

### ~~xmc.xmapp.listPageAncestors~~

> **xmc.xmapp.listPageAncestors**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:128](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L128)

#### ~~params~~

> **params**: `Options`\<[`ListPageAncestorsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListPageAncestorsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`PageResponse`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PageResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageResponse\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about the ancestors of a page.

***

### ~~xmc.xmapp.listPageChildren~~

> **xmc.xmapp.listPageChildren**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:136](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L136)

#### ~~params~~

> **params**: `Options`\<[`ListPageChildrenData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListPageChildrenData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`PageResponse`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PageResponse.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageResponse\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about the children of a page.

***

### ~~xmc.xmapp.listPageVariants~~

> **xmc.xmapp.listPageVariants**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:24](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L24)

#### ~~params~~

> **params**: `Options`\<[`ListPageVariantsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListPageVariantsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches the identifiers of currently active personalization variants for a page.

***

### ~~xmc.xmapp.listSites~~

> **xmc.xmapp.listSites**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:80](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L80)

#### ~~params~~

> **params**: `Options`\<[`ListSitesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListSitesData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches the list of sites in the environment, with associated details.

***

### ~~xmc.xmapp.listSiteTemplates~~

> **xmc.xmapp.listSiteTemplates**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:168](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L168)

#### ~~params~~

> **params**: `Options`\<[`ListSiteTemplatesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListSiteTemplatesData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`SiteTemplate`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SiteTemplate.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteTemplate\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Gets the site templates available in the environment that can be used for creating sites. Learn more about [site templates](https://doc.sitecore.com/xmc/en/developers/xm-cloud/create-a-site-template-for-the-xm-cloud-dashboard.html).

***

### ~~xmc.xmapp.listSupportedLanguages~~

> **xmc.xmapp.listSupportedLanguages**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:16](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L16)

#### ~~params~~

> **params**: `Options`\<[`ListSupportedLanguagesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListSupportedLanguagesData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`SupportedLanguage`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SupportedLanguage.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: SupportedLanguage\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Retrieves the list of languages supported by Sitecore XM Cloud, and associated data.

***

### ~~xmc.xmapp.listTrackedSites~~

> **xmc.xmapp.listTrackedSites**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:96](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L96)

#### ~~params~~

> **params**: `Options`\<[`ListTrackedSitesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ListTrackedSitesData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md)[]; `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site\[\]; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches a list of sites that use an [analytics identifier](https://doc.sitecore.com/xmc/en/users/xm-cloud/manage-personalization-and-analytics-for-sites.html).

***

### ~~xmc.xmapp.retrieveCollection~~

> **xmc.xmapp.retrieveCollection**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:48](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L48)

#### ~~params~~

> **params**: `Options`\<[`RetrieveCollectionData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveCollectionData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SiteCollection.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about a site collection.

***

### ~~xmc.xmapp.retrieveHost~~

> **xmc.xmapp.retrieveHost**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:152](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L152)

#### ~~params~~

> **params**: `Options`\<[`RetrieveHostData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveHostData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Host.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches details about a site host.

***

### ~~xmc.xmapp.retrieveJob~~

> **xmc.xmapp.retrieveJob**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:72](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L72)

#### ~~params~~

> **params**: `Options`\<[`RetrieveJobData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveJobData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Job`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Job.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Job; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about a background job.

***

### ~~xmc.xmapp.retrieveLocalizationStatistics~~

> **xmc.xmapp.retrieveLocalizationStatistics**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:176](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L176)

#### ~~params~~

> **params**: `Options`\<[`RetrieveLocalizationStatisticsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveLocalizationStatisticsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`LocalizationStatistics`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/LocalizationStatistics.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: LocalizationStatistics; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches localization statistics for a site, including the number of pages in each locale.

***

### ~~xmc.xmapp.retrievePageHierarchy~~

> **xmc.xmapp.retrievePageHierarchy**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:120](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L120)

#### ~~params~~

> **params**: `Options`\<[`RetrievePageHierarchyData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrievePageHierarchyData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`PageHierarchy`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PageHierarchy.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageHierarchy; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches hierarchy information about a page, including its children, ancestors, and siblings.

***

### ~~xmc.xmapp.retrieveSite~~

> **xmc.xmapp.retrieveSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:88](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L88)

#### ~~params~~

> **params**: `Options`\<[`RetrieveSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches information about a site.

***

### ~~xmc.xmapp.retrieveSiteHierarchy~~

> **xmc.xmapp.retrieveSiteHierarchy**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:112](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L112)

#### ~~params~~

> **params**: `Options`\<[`RetrieveSiteHierarchyData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveSiteHierarchyData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`PageHierarchy`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PageHierarchy.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageHierarchy; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches hierarchy information about the main page of a site, including its children, ancestors, and siblings.

***

### ~~xmc.xmapp.retrieveSitemapConfiguration~~

> **xmc.xmapp.retrieveSitemapConfiguration**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:184](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L184)

#### ~~params~~

> **params**: `Options`\<[`RetrieveSitemapConfigurationData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveSitemapConfigurationData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`SitemapConfiguration`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SitemapConfiguration.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SitemapConfiguration; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches a [sitemap](https://doc.sitecore.com/xmc/en/developers/xm-cloud/configure-a-sitemap.html) configuration.

***

### ~~xmc.xmapp.retrieveWorkflowStatistics~~

> **xmc.xmapp.retrieveWorkflowStatistics**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:192](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L192)

#### ~~params~~

> **params**: `Options`\<[`RetrieveWorkflowStatisticsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RetrieveWorkflowStatisticsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`WorkflowsStatistics`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/WorkflowsStatistics.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: WorkflowsStatistics; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### ~~subscribe~~

> **subscribe**: `false`

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Fetches the workflows defined for a site, their states, and the number of pages in each state.
