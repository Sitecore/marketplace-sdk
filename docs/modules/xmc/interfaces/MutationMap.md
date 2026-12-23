[**@sitecore-marketplace-sdk/xmc**](../README.md)

***

[@sitecore-marketplace-sdk/xmc](../README.md) / MutationMap

# Interface: MutationMap

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:252

## Properties

### pages.context

> **pages.context**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:258

#### params

> **params**: `PagesContextParams`

#### response

> **response**: `void`

#### subscribe

> **subscribe**: `false`

***

### pages.reloadCanvas

> **pages.reloadCanvas**: `object`

Defined in: node\_modules/.pnpm/@sitecore-marketplace-sdk+client@0.4.1/node\_modules/@sitecore-marketplace-sdk/client/dist/sdk-types.d.ts:253

#### params

> **params**: `void`

#### response

> **response**: `void`

#### subscribe

> **subscribe**: `false`

***

### xmc.agent.assetsUpdateAsset

> **xmc.agent.assetsUpdateAsset**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:372](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L372)

Updates the metadata and properties of an existing digital asset, such as alt text, description, and tags.

#### params

> **params**: `Options`\<[`AssetsUpdateAssetData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetsUpdateAssetData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`UpdateAssetResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/UpdateAssetResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UpdateAssetResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.assetsUploadAsset

> **xmc.agent.assetsUploadAsset**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:366](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L366)

Uploads a new digital asset to the system and stores it with the provided metadata.

#### params

> **params**: `Options`\<[`AssetsUploadAssetData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AssetsUploadAssetData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`UploadAssetResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/UploadAssetResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UploadAssetResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.briefCreateBrief

> **xmc.agent.briefCreateBrief**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:428](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L428)

Creates a brief using the specified brief type ID, locale, and provided data fields. The new brief is saved as a draft in the [Brief management tool](https://doc.sitecore.com/sai/en/users/sitecoreai/managing-briefs.html).

#### params

> **params**: `Options`\<[`BriefCreateBriefData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BriefCreateBriefData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`CreateBriefResponseModel`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/CreateBriefResponseModel.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: CreateBriefResponseModel; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.briefsGenerateBrief

> **xmc.agent.briefsGenerateBrief**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:434](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L434)

Generates a brief draft and the content of its fields, using the specified brief type, brand kit, and prompt. This endpoint does not save the generated draft. You can copy the response and use the [Create a brief](#operation/brief-create_brief) endpoint to save it in the [Brief management tool](https://doc.sitecore.com/sai/en/users/sitecoreai/managing-briefs.html).

#### params

> **params**: `Options`\<[`BriefsGenerateBriefData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BriefsGenerateBriefData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GenerateBriefResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GenerateBriefResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GenerateBriefResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.briefsGenerateBriefDeprecated

> **xmc.agent.briefsGenerateBriefDeprecated**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:442](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L442)

Generates a brief and the content of its fields, using the specified brief type, brand kit, and prompt. This endpoint does not save the generated draft. You can copy the response and use the [Create a brief](#operation/brief-create_brief) endpoint to save it in the [Brief management tool](https://doc.sitecore.com/sai/en/users/sitecoreai/managing-briefs.html).

*Note:** This endpoint is maintained for backward compatibility and will be deprecated and removed on September 20, 2026. Use the [Generate a brief endpoint](https://api-docs.sitecore.com/sai/agent-api/briefs/briefs-generate_brief) going forward.

#### params

> **params**: `Options`\<[`BriefsGenerateBriefDeprecatedData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BriefsGenerateBriefDeprecatedData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`GenerateBriefResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/GenerateBriefResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: GenerateBriefResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.briefUpdateBrief

> **xmc.agent.briefUpdateBrief**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:448](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L448)

Partially updates an existing brief using the provided fields. Only the fields included in the request body will be updated; all other existing fields will remain unchanged.

#### params

> **params**: `Options`\<[`BriefUpdateBriefData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/BriefUpdateBriefData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`UpdateBriefResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/UpdateBriefResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UpdateBriefResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.componentsCreateComponentDatasource

> **xmc.agent.componentsCreateComponentDatasource**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:360](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L360)

Creates a new datasource item for a specific component using the provided data field values. The datasource will be created in the appropriate location based on the component's configuration.

#### params

> **params**: `Options`\<[`ComponentsCreateComponentDatasourceData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ComponentsCreateComponentDatasourceData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`CreateComponentDatasourceResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/CreateComponentDatasourceResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: CreateComponentDatasourceResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.contentCreateContentItem

> **xmc.agent.contentCreateContentItem**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:342](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L342)

Creates a new content item using the specified template and field values.

#### params

> **params**: `Options`\<[`ContentCreateContentItemData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentCreateContentItemData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`CreateContentItemResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/CreateContentItemResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: CreateContentItemResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.contentDeleteContent

> **xmc.agent.contentDeleteContent**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:348](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L348)

Deletes a content item and all its child items across all languages by moving them to the recycle bin, where they can be restored. If `remove_references=true`, all page components that use the item as a datasource are also removed. The response includes `archiveId` and `archiveName` to identify the item in the recycle bin.

#### params

> **params**: `Options`\<[`ContentDeleteContentData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentDeleteContentData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`DeleteContentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/DeleteContentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: DeleteContentResponse; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.contentUpdateContent

> **xmc.agent.contentUpdateContent**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:354](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L354)

Updates an existing content item, including its fields and language.

#### params

> **params**: `Options`\<[`ContentUpdateContentData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ContentUpdateContentData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`UpdateContentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/UpdateContentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UpdateContentResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.experimentsCreateComponentAbTest

> **xmc.agent.experimentsCreateComponentAbTest**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:378](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L378)

Creates a new A/B/n test for a specific component on a page. This allows you to compare two or more variants of the component and determine which one performs better.

#### params

> **params**: `Options`\<[`ExperimentsCreateComponentAbTestData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentsCreateComponentAbTestData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ExperimentFlowResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentFlowResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ExperimentFlowResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.experimentsUpdateAbTest

> **xmc.agent.experimentsUpdateAbTest**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:384](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L384)

Updates an existing A/B/n test for a specific component on a page. This allows you to modify the variants, targeting rules, or other settings of the test.

#### params

> **params**: `Options`\<[`ExperimentsUpdateAbTestData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentsUpdateAbTestData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ExperimentFlowResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperimentFlowResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ExperimentFlowResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.flowsResetComponentVariant

> **xmc.agent.flowsResetComponentVariant**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:416](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L416)

Removes any applied personalization or A/B/n test variant set up, such as copy, hide, or swap, from a component and restores it to its original state.

#### params

> **params**: `Options`\<[`FlowsResetComponentVariantData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/FlowsResetComponentVariantData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ResetComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ResetComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ResetComponentResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.flowsSetupVariant

> **xmc.agent.flowsSetupVariant**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:422](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L422)

Sets up a variant for a specific A/B/n test or personalization by copying, hiding, or swapping the original component.

#### params

> **params**: `Options`\<[`FlowsSetupVariantData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/FlowsSetupVariantData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SetupVariantResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SetupVariantResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SetupVariantResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.jobsRevertJob

> **xmc.agent.jobsRevertJob**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:454](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L454)

Reverts the operations linked to a specific job ID, restoring the state prior to execution. This is useful for undoing changes made by automated processes.

#### params

> **params**: `Options`\<[`JobsRevertJobData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/JobsRevertJobData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesAddComponentOnPage

> **xmc.agent.pagesAddComponentOnPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:318](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L318)

Adds a component to a specific placeholder on a page. You can specify the component type, placeholder location, and configure its initial settings. Optionally, you can specify its position relative to an existing component.

#### params

> **params**: `Options`\<[`PagesAddComponentOnPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesAddComponentOnPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`AddComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AddComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: AddComponentResponse; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesAddLanguageToPage

> **xmc.agent.pagesAddLanguageToPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:312](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L312)

Adds a new language version for an existing page. This allows you to have the same page content available in multiple languages.

#### params

> **params**: `Options`\<[`PagesAddLanguageToPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesAddLanguageToPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`AddLanguageResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/AddLanguageResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: AddLanguageResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesCreatePage

> **xmc.agent.pagesCreatePage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:306](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L306)

Creates a new page using the specified template under the parent page. You can set field values and the language for the new page.

#### params

> **params**: `Options`\<[`PagesCreatePageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesCreatePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`CreatePageResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/CreatePageResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: CreatePageResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesMoveComponentOnPage

> **xmc.agent.pagesMoveComponentOnPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:330](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L330)

Moves a component instance before or after another component instance on the base page layout. Components can move between compatible editable placeholders. Use targetPlaceholderPath when moving into an empty placeholder.

#### params

> **params**: `Options`\<[`PagesMoveComponentOnPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesMoveComponentOnPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`MoveComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/MoveComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: MoveComponentResponse; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesRemoveComponentOnPage

> **xmc.agent.pagesRemoveComponentOnPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:336](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L336)

Removes a specific component from a page. Use this to clean up orphaned component references after deleting a datasource item.

#### params

> **params**: `Options`\<[`PagesRemoveComponentOnPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesRemoveComponentOnPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`RemoveComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/RemoveComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: RemoveComponentResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.pagesSetComponentDatasource

> **xmc.agent.pagesSetComponentDatasource**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:324](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L324)

Sets the datasource for a specific component on a page. You can specify a new data source item or clear the existing one.

#### params

> **params**: `Options`\<[`PagesSetComponentDatasourceData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PagesSetComponentDatasourceData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SetComponentDatasourceResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/SetComponentDatasourceResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SetComponentDatasourceResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.personalizationCreatePersonalizationVersion

> **xmc.agent.personalizationCreatePersonalizationVersion**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:398](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L398)

Creates a new personalization variant of a page, enabling you to define targeting rules for different audiences.

#### params

> **params**: `Options`\<[`PersonalizationCreatePersonalizationVersionData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationCreatePersonalizationVersionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ExperienceFlowResponseV2`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperienceFlowResponseV2.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ExperienceFlowResponseV2; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.personalizationCreatePersonalizationVersionV1

> **xmc.agent.personalizationCreatePersonalizationVersionV1**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:392](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L392)

Creates a new personalization variant of a page using a single condition template and parameters.

*Note:** This endpoint is maintained for backward compatibility and will be deprecated and removed on August 4, 2026. Use the [Create a personalization variant v2 endpoint](https://api-docs.sitecore.com/sai/agent-api/personalization/personalization-create_personalization_version) going forward.

#### params

> **params**: `Options`\<[`PersonalizationCreatePersonalizationVersionV1Data`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationCreatePersonalizationVersionV1Data.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ExperienceFlowResponseV1`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperienceFlowResponseV1.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ExperienceFlowResponseV1; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.personalizationHideComponentOnDefaultPage

> **xmc.agent.personalizationHideComponentOnDefaultPage**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:410](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L410)

Hides a component on the default page variant. Personalization must already exist on the page before you use this endpoint. A default page variant exists only after page variants have been created to personalize a page.

#### params

> **params**: `Options`\<[`PersonalizationHideComponentOnDefaultPageData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationHideComponentOnDefaultPageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`HideComponentResponse`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/HideComponentResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: HideComponentResponse; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.agent.personalizationUpdatePersonalizationVersion

> **xmc.agent.personalizationUpdatePersonalizationVersion**: `object`

Defined in: [packages/xmc/src/client-agent/augmentation.gen.ts:404](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-agent/augmentation.gen.ts#L404)

Updates the audience name, variant name, and targeting rules of an existing personalization variant.

#### params

> **params**: `Options`\<[`PersonalizationUpdatePersonalizationVersionData`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/PersonalizationUpdatePersonalizationVersionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`ExperienceFlowResponseV2`](../@sitecore-marketplace-sdk/namespaces/Agent/type-aliases/ExperienceFlowResponseV2.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: ExperienceFlowResponseV2; error: undefined; \} \| \{ data: undefined; error: HttpValidationError; \}) & \{ request: Request; response: Response; \}

***

### xmc.authoring.graphql

> **xmc.authoring.graphql**: `object`

Defined in: [packages/xmc/src/client-authoring/augmentation.gen.ts:10](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-authoring/augmentation.gen.ts#L10)

Send a GraphQL query or mutation request to the Sitecore Authoring API. Both queries and mutations are supported.

#### params

> **params**: `Options`\<[`GraphqlData`](../@sitecore-marketplace-sdk/namespaces/Authoring/type-aliases/GraphqlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `data?`: \{\[`key`: `string`\]: `unknown`; \}; `errors?`: `object`[]; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ data?: \{ \[key: string\]: unknown; \} \| undefined; errors?: \{ message?: string \| undefined; locations?: \{ line?: number \| undefined; column?: number \| undefined; \}\[\] \| undefined; path?: string\[\] \| undefined; \}\[\] \| undefined; \}; error: undefined; \} \| \{ ...; \}) & \{ ...; \}

***

### xmc.contentTransfer.completeChunkSetTransfer

> **xmc.contentTransfer.completeChunkSetTransfer**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:51](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L51)

Marks the specified chunk set as complete for the given transfer.

#### params

> **params**: `Options`\<[`CompleteChunkSetTransferData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/CompleteChunkSetTransferData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `ContentTransferFileName`: `string`; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ ContentTransferFileName: string; \}; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.contentTransfer.createContentTransfer

> **xmc.contentTransfer.createContentTransfer**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:39](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L39)

Creates a new transfer in the Source environment.

#### params

> **params**: `Options`\<[`CreateContentTransferData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/CreateContentTransferData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.contentTransfer.deleteContentTransfer

> **xmc.contentTransfer.deleteContentTransfer**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:57](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L57)

Deletes the content transfer by transfer ID. Starts a clean-up of all resources related to content transfer in Source or Target environments.

#### params

> **params**: `Options`\<[`DeleteContentTransferData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/DeleteContentTransferData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.contentTransfer.saveChunk

> **xmc.contentTransfer.saveChunk**: `object`

Defined in: [packages/xmc/src/client-content-transfer/augmentation.gen.ts:45](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content-transfer/augmentation.gen.ts#L45)

Saves the specified chunk from the specified chunk set in the Target environment.

#### params

> **params**: `Options`\<[`SaveChunkData`](../@sitecore-marketplace-sdk/namespaces/ContentTransfer/type-aliases/SaveChunkData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.live.graphql

> **xmc.live.graphql**: `object`

Defined in: [packages/xmc/src/client-content/augmentation.gen.ts:16](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content/augmentation.gen.ts#L16)

Send a GraphQL query request to the Sitecore GraphQL API. Mutations are not supported by the Preview API and Delivery API.

#### params

> **params**: `Options`\<[`GraphqlData`](../@sitecore-marketplace-sdk/namespaces/Content/type-aliases/GraphqlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `data?`: \{\[`key`: `string`\]: `unknown`; \}; `errors?`: `object`[]; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ data?: \{ \[key: string\]: unknown; \} \| undefined; errors?: \{ message?: string \| undefined; locations?: \{ line?: number \| undefined; column?: number \| undefined; \}\[\] \| undefined; path?: string\[\] \| undefined; \}\[\] \| undefined; \}; error: undefined; \} \| \{ ...; \}) & \{ ...; \}

***

### xmc.pages.addPageVersion

> **xmc.pages.addPageVersion**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:114](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L114)

Creates a new version of a page.

#### params

> **params**: `Options`\<[`AddPageVersionData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/AddPageVersionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `number`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: number; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.addPageVersions

> **xmc.pages.addPageVersions**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:72](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L72)

Creates a new version of a page.

#### params

> **params**: `Options`\<[`AddPageVersionsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/AddPageVersionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `number`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: number; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.createBlueprint

> **xmc.pages.createBlueprint**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:84](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L84)

Creates a new page from an existing blueprint.

#### params

> **params**: `Options`\<[`CreateBlueprintData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/CreateBlueprintData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.createPage

> **xmc.pages.createPage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:78](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L78)

Creates a new page.

#### params

> **params**: `Options`\<[`CreatePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/CreatePageData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`PageOperationResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageOperationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageOperationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.deletePage

> **xmc.pages.deletePage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:60](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L60)

Deletes a page.

#### params

> **params**: `Options`\<[`DeletePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/DeletePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `boolean`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: boolean; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.deletePageVersions

> **xmc.pages.deletePageVersions**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:126](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L126)

Deletes the specified version of a page.

#### params

> **params**: `Options`\<[`DeletePageVersionsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/DeletePageVersionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `number`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: number; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.duplicatePage

> **xmc.pages.duplicatePage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:102](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L102)

Creates a copy of a page.

#### params

> **params**: `Options`\<[`DuplicatePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/DuplicatePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageOperationResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageOperationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageOperationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.renamePage

> **xmc.pages.renamePage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:108](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L108)

Changes the name of a page.

#### params

> **params**: `Options`\<[`RenamePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/RenamePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageOperationResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageOperationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageOperationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.saveFields

> **xmc.pages.saveFields**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:96](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L96)

Updates the fields of a page.

#### params

> **params**: `Options`\<[`SaveFieldsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/SaveFieldsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SavePageResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/SavePageResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SavePageResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.saveLayout

> **xmc.pages.saveLayout**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:90](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L90)

Updates the layout of a page.

#### params

> **params**: `Options`\<[`SaveLayoutData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/SaveLayoutData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SavePageResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/SavePageResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SavePageResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.translatePage

> **xmc.pages.translatePage**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:120](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L120)

Creates a new translated version of a single page using the Stream API.

#### params

> **params**: `Options`\<[`TranslatePageData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/TranslatePageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.pages.updateFields

> **xmc.pages.updateFields**: `object`

Defined in: [packages/xmc/src/client-pages/augmentation.gen.ts:66](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-pages/augmentation.gen.ts#L66)

Updates values of existing fields for a specific page.

#### params

> **params**: `Options`\<[`UpdateFieldsData`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/UpdateFieldsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`PageOperationResult`](../@sitecore-marketplace-sdk/namespaces/Pages/type-aliases/PageOperationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageOperationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.preview.graphql

> **xmc.preview.graphql**: `object`

Defined in: [packages/xmc/src/client-content/augmentation.gen.ts:10](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-content/augmentation.gen.ts#L10)

Send a GraphQL query request to the Sitecore GraphQL API. Mutations are not supported by the Preview API and Delivery API.

#### params

> **params**: `Options`\<[`GraphqlData`](../@sitecore-marketplace-sdk/namespaces/Content/type-aliases/GraphqlData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: \{ `data?`: \{\[`key`: `string`\]: `unknown`; \}; `errors?`: `object`[]; \}; `request`: `Request`; `response`: `Response`; \} \| (\{ data: \{ data?: \{ \[key: string\]: unknown; \} \| undefined; errors?: \{ message?: string \| undefined; locations?: \{ line?: number \| undefined; column?: number \| undefined; \}\[\] \| undefined; path?: string\[\] \| undefined; \}\[\] \| undefined; \}; error: undefined; \} \| \{ ...; \}) & \{ ...; \}

***

### xmc.sites.addFavoriteSite

> **xmc.sites.addFavoriteSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:221](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L221)

Adds a site to your list of favorites

#### params

> **params**: `Options`\<[`AddFavoriteSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/AddFavoriteSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.addFavoriteSiteTemplate

> **xmc.sites.addFavoriteSiteTemplate**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:227](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L227)

Adds a site template to your list of favorites

#### params

> **params**: `Options`\<[`AddFavoriteSiteTemplateData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/AddFavoriteSiteTemplateData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`FavoriteDto`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/FavoriteDto.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: FavoriteDto; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.aggregateLivePageVariants

> **xmc.sites.aggregateLivePageVariants**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:251](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L251)

Returns currently active personalization variants for the requested pages.

#### params

> **params**: `Options`\<[`AggregateLivePageVariantsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/AggregateLivePageVariantsData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`PageVariantsAggregationResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PageVariantsAggregationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageVariantsAggregationResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.aggregatePageData

> **xmc.sites.aggregatePageData**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:257](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L257)

Aggregates data about multiple pages and their components.

#### params

> **params**: `Options`\<[`AggregatePageDataData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/AggregatePageDataData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`PagesAggregationResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/PagesAggregationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PagesAggregationResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.copySite

> **xmc.sites.copySite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:336](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L336)

You can create a site by duplicating an existing one. When you duplicate a site, its content items (such as pages and images, folder structure, and links) are copied. Most of the settings are also copied, but you can change those later. The new site's path parameters and response body schema will be the same as the original site.

#### params

> **params**: `Options`\<[`CopySiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CopySiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.createCollection

> **xmc.sites.createCollection**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:203](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L203)

Creates a collection by specifying a name and, optionally, a display name and description.

#### params

> **params**: `Options`\<[`CreateCollectionData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CreateCollectionData.md), `boolean`, `unknown`\> \| `undefined`

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.createHost

> **xmc.sites.createHost**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:372](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L372)

Creates a host for a site.

#### params

> **params**: `Options`\<[`CreateHostData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CreateHostData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Host.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.createLanguage

> **xmc.sites.createLanguage**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:197](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L197)

Adds a language to your environment, so you can create content and build websites in that language. You can choose from the language supported by SitecoreAI. If you do not know the language code of the language, first retrieve the list of languages supported in SitecoreAI.
           To add a language to the system, you must provide the language code. You can optionally input additional parameters, such as region code and spell checker.
           If you want to add a custom language not in the default cultures, register it as a custom culture (as described in .NET CultureInfo class) and update the LanguageDefinitions.config file.

#### params

> **params**: `Options`\<[`CreateLanguageData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CreateLanguageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Language`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Language.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Language; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.createProfile

> **xmc.sites.createProfile**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:233](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L233)

Creates a new profile in the environment.

#### params

> **params**: `Options`\<[`CreateProfileData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CreateProfileData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`EditorProfileModel`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/EditorProfileModel.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: EditorProfileModel; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.createSite

> **xmc.sites.createSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:315](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L315)

[Creates a site](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site.html) for the environment.
           Sites are created using  [site templates](https://doc.sitecore.com/xmc/en/developers/xm-cloud/create-a-site-template-for-the-xm-cloud-dashboard.html). Every site belongs to a [site collection](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site-collection.html). You can either create a site inside an existing collection or create a new one.
           It is also possible to create a site by duplicating a site.

#### params

> **params**: `Options`\<[`CreateSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/CreateSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.deleteCollection

> **xmc.sites.deleteCollection**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:209](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L209)

Deletes a site collection, including sites in that collection.

#### params

> **params**: `Options`\<[`DeleteCollectionData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DeleteCollectionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.deleteHost

> **xmc.sites.deleteHost**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:378](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L378)

Deletes a site using a hostID. Deletes a site, including its pages, settings, media files, data sources, presentation elements, dictionaries, components, variants, and page designs. Everyone in the environment will lose access to the deleted site.

#### params

> **params**: `Options`\<[`DeleteHostData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DeleteHostData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.deleteLanguage

> **xmc.sites.deleteLanguage**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:288](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L288)

Deletes a language from the SitecoreAI environment.
           To delete a language from the system, you must provide the regional ISO code of the language. If you do not know the ISO code of the language, first retrieve the list of languages added to the environment.

#### params

> **params**: `Options`\<[`DeleteLanguageData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DeleteLanguageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `boolean`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: boolean; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.deleteProfile

> **xmc.sites.deleteProfile**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:239](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L239)

Deletes a profile, including the toolbar configuration associated with that profile.

#### params

> **params**: `Options`\<[`DeleteProfileData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DeleteProfileData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.deleteSite

> **xmc.sites.deleteSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:324](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L324)

Deletes a site, including its pages, settings, media files, data sources, presentation elements, dictionaries, components, variants, and page designs. Everyone in the environment will lose access to the deleted site.
          Deleting a site affects related websites in the collection:
          • If the site [shares](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site.html#share-a-site) items with other sites, this might result in broken links.
          • Items that are cloned to other sites are turned into regular items, and the links removed.

#### params

> **params**: `Options`\<[`DeleteSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DeleteSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.detachAnalyticsIdentifier

> **xmc.sites.detachAnalyticsIdentifier**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:366](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L366)

Removes the analytics identifiers from one or more sites.

#### params

> **params**: `Options`\<[`DetachAnalyticsIdentifierData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/DetachAnalyticsIdentifierData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.removeFavoriteSite

> **xmc.sites.removeFavoriteSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:301](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L301)

Removes a site from your list of favorites

#### params

> **params**: `Options`\<[`RemoveFavoriteSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RemoveFavoriteSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.removeFavoriteSiteTemplate

> **xmc.sites.removeFavoriteSiteTemplate**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:307](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L307)

Removes a site template from your list of favorites

#### params

> **params**: `Options`\<[`RemoveFavoriteSiteTemplateData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RemoveFavoriteSiteTemplateData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.renameCollection

> **xmc.sites.renameCollection**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:263](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L263)

Changes the system name of a site collection.

#### params

> **params**: `Options`\<[`RenameCollectionData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RenameCollectionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.renameSite

> **xmc.sites.renameSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:342](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L342)

Changes the system name of a site.

#### params

> **params**: `Options`\<[`RenameSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/RenameSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`JobResponse`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/JobResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: JobResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.sortCollections

> **xmc.sites.sortCollections**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:269](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L269)

By assigning a sort value to site collection IDs, you can use this endpoint to apply an order by which collections are sorted in the Sites user interface and in Content Editor. The lower the sort value, the higher the site appears in the interface.

#### params

> **params**: `Options`\<[`SortCollectionsData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SortCollectionsData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.sortSites

> **xmc.sites.sortSites**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:348](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L348)

By assigning a sort value to site IDs, you can use this endpoint to apply an order by which sites are sorted in the Sites user interface and in Content Editor. The lower the sort value, the higher the site appears in the interface.

#### params

> **params**: `Options`\<[`SortSitesData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SortSitesData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.translateSite

> **xmc.sites.translateSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:402](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L402)

Creates new translated versions of all items for a specific site using the Stream API.

#### params

> **params**: `Options`\<[`TranslateSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/TranslateSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateCollection

> **xmc.sites.updateCollection**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:215](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L215)

Updates the display name and the description of the site collection. To change the system name of a collection, see [rename a site collection](#tag/Collections/operation/Rename).

#### params

> **params**: `Options`\<[`UpdateCollectionData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateCollectionData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SiteCollection.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateHost

> **xmc.sites.updateHost**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:384](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L384)

Modifies the properties of a host.

#### params

> **params**: `Options`\<[`UpdateHostData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateHostData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateLanguage

> **xmc.sites.updateLanguage**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:295](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L295)

Updates a [language supported](https://doc.sitecore.com/xmc/en/users/xm-cloud/add-a-language-to-your-xm-cloud-environment.html#add-a-custom-language) by SitecoreAI.
           To update a language, you must provide the regional ISO code of the language. If you do not know the ISO code of the language, first retrieve the list of languages supported in SitecoreAI.

#### params

> **params**: `Options`\<[`UpdateLanguageData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateLanguageData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: Language \| ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateProfile

> **xmc.sites.updateProfile**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:245](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L245)

Updates the properties of a profile.

#### params

> **params**: `Options`\<[`UpdateProfileData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateProfileData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`EditorProfileModel`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/EditorProfileModel.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: EditorProfileModel; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateSite

> **xmc.sites.updateSite**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:330](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L330)

Updates various parameters of a site. To change the name of a site, see [rename a site](#tag/Sites/operation/Rename).

#### params

> **params**: `Options`\<[`UpdateSiteData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateSiteData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/Site.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.updateSitemapConfiguration

> **xmc.sites.updateSitemapConfiguration**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:396](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L396)

Updates a [sitemap](https://doc.sitecore.com/xmc/en/developers/xm-cloud/configure-a-sitemap.html) configuration.

#### params

> **params**: `Options`\<[`UpdateSitemapConfigurationData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UpdateSitemapConfigurationData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`SitemapConfiguration`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/SitemapConfiguration.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SitemapConfiguration; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.uploadSiteThumbnail

> **xmc.sites.uploadSiteThumbnail**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:390](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L390)

Uploads an image to be used as [thumbnail](https://doc.sitecore.com/xmc/en/users/ea-xm-cloud/manage-sites.html#manage-general-site-settings) for a site when it is displayed in the [SitecoreAI Sites application](https://doc.sitecore.com/xmc/en/users/xm-cloud/sites.html).

#### params

> **params**: `Options`\<[`UploadSiteThumbnailData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UploadSiteThumbnailData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`UploadMediaOutput`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/UploadMediaOutput.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UploadMediaOutput; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.validateCollectionName

> **xmc.sites.validateCollectionName**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:281](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L281)

Validates a site collection name to ensure it meets the required criteria. The validations applied to the collection name:
- Is a string and can't be null.
- Is unique.
- The length of the name is a maximum of 50 characters.
- Can't start or end with a space.
- Can't start with a dash.
- Can include Latin alphanumeric characters, spaces and dashes.

#### params

> **params**: `Options`\<[`ValidateCollectionNameData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ValidateCollectionNameData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`NameValidationResult`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/NameValidationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: NameValidationResult; error: undefined; \} \| \{ data: undefined; error: unknown; \}) & \{ request: Request; response: Response; \}

***

### xmc.sites.validateSiteName

> **xmc.sites.validateSiteName**: `object`

Defined in: [packages/xmc/src/client-sites/augmentation.gen.ts:360](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-sites/augmentation.gen.ts#L360)

Validates a site name to ensure it meets the required criteria. The validations applied to the site name:
- Is a string and can't be null.
- Is unique.
- The length of the name is a maximum of 50 characters.
- Can't start or end with a space.
- Can't start with a dash.
- Can include Latin alphanumeric characters, spaces and dashes.

#### params

> **params**: `Options`\<[`ValidateSiteNameData`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/ValidateSiteNameData.md), `boolean`, `unknown`\>

#### response

> **response**: \{ `data`: [`NameValidationResult`](../@sitecore-marketplace-sdk/namespaces/Sites/type-aliases/NameValidationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: NameValidationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

***

### ~~xmc.xmapp.addFavoriteSite~~

> **xmc.xmapp.addFavoriteSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:234](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L234)

#### ~~params~~

> **params**: `Options`\<[`AddFavoriteSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/AddFavoriteSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Adds a site to your list of favorites

***

### ~~xmc.xmapp.aggregateLivePageVariants~~

> **xmc.xmapp.aggregateLivePageVariants**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:241](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L241)

#### ~~params~~

> **params**: `Options`\<[`AggregateLivePageVariantsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/AggregateLivePageVariantsData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`PageVariantsAggregationResponse`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PageVariantsAggregationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PageVariantsAggregationResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Returns currently active personalization variants for the requested pages.

***

### ~~xmc.xmapp.aggregatePageData~~

> **xmc.xmapp.aggregatePageData**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:248](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L248)

#### ~~params~~

> **params**: `Options`\<[`AggregatePageDataData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/AggregatePageDataData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: [`PagesAggregationResponse`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/PagesAggregationResponse.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: PagesAggregationResponse; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Aggregates data about multiple pages and their components.

***

### ~~xmc.xmapp.copySite~~

> **xmc.xmapp.copySite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:331](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L331)

#### ~~params~~

> **params**: `Options`\<[`CopySiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/CopySiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

You can create a site by duplicating an existing one. When you duplicate a site, its content items (such as pages and images, folder structure, and links) are copied. Most of the settings are also copied, but you can change those later. The new site's path parameters and response body schema will be the same as the original site.

***

### ~~xmc.xmapp.createCollection~~

> **xmc.xmapp.createCollection**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:213](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L213)

#### ~~params~~

> **params**: `Options`\<[`CreateCollectionData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/CreateCollectionData.md), `boolean`, `unknown`\> \| `undefined`

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Creates a collection by specifying a name and, optionally, a display name and description.

***

### ~~xmc.xmapp.createHost~~

> **xmc.xmapp.createHost**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:372](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L372)

#### ~~params~~

> **params**: `Options`\<[`CreateHostData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/CreateHostData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Host`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Host.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Host; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Creates a host for a site.

***

### ~~xmc.xmapp.createLanguage~~

> **xmc.xmapp.createLanguage**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:206](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L206)

#### ~~params~~

> **params**: `Options`\<[`CreateLanguageData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/CreateLanguageData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Language`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Language.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Language; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Adds a language to your environment, so you can create content and build websites in that language. You can choose from the language supported by Sitecore XM Cloud. If you do not know the language code of the language, first retrieve the list of languages supported in Sitecore XM Cloud.
           To add a language to the system, you must provide the language code. You can optionally input additional parameters, such as region code and spell checker.
           If you want to add a custom language not in the default cultures, register it as a custom culture (as described in .NET CultureInfo class) and update the LanguageDefinitions.config file.

***

### ~~xmc.xmapp.createSite~~

> **xmc.xmapp.createSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:307](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L307)

#### ~~params~~

> **params**: `Options`\<[`CreateSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/CreateSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

[Creates a site](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site.html) for the environment.
           Sites are created using  [site templates](https://doc.sitecore.com/xmc/en/developers/xm-cloud/create-a-site-template-for-the-xm-cloud-dashboard.html). Every site belongs to a [site collection](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site-collection.html). You can either create a site inside an existing collection or create a new one.
           It is also possible to create a site by duplicating a site.

***

### ~~xmc.xmapp.deleteCollection~~

> **xmc.xmapp.deleteCollection**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:220](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L220)

#### ~~params~~

> **params**: `Options`\<[`DeleteCollectionData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/DeleteCollectionData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Deletes a site collection, including sites in that collection.

***

### ~~xmc.xmapp.deleteHost~~

> **xmc.xmapp.deleteHost**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:379](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L379)

#### ~~params~~

> **params**: `Options`\<[`DeleteHostData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/DeleteHostData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Deletes a site using a hostID. Deletes a site, including its pages, settings, media files, data sources, presentation elements, dictionaries, components, variants, and page designs. Everyone in the environment will lose access to the deleted site.

***

### ~~xmc.xmapp.deleteLanguage~~

> **xmc.xmapp.deleteLanguage**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:283](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L283)

#### ~~params~~

> **params**: `Options`\<[`DeleteLanguageData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/DeleteLanguageData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `boolean`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: boolean; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Deletes a language from the XM Cloud environment.
           To delete a language from the system, you must provide the regional ISO code of the language. If you do not know the ISO code of the language, first retrieve the list of languages added to the environment.

***

### ~~xmc.xmapp.deleteSite~~

> **xmc.xmapp.deleteSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:317](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L317)

#### ~~params~~

> **params**: `Options`\<[`DeleteSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/DeleteSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Deletes a site, including its pages, settings, media files, data sources, presentation elements, dictionaries, components, variants, and page designs. Everyone in the environment will lose access to the deleted site.
          Deleting a site affects related websites in the collection:
          • If the site [shares](https://doc.sitecore.com/xmc/en/users/xm-cloud/create-a-site.html#share-a-site) items with other sites, this might result in broken links.
          • Items that are cloned to other sites are turned into regular items, and the links removed.

***

### ~~xmc.xmapp.detachAnalyticsIdentifier~~

> **xmc.xmapp.detachAnalyticsIdentifier**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:365](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L365)

#### ~~params~~

> **params**: `Options`\<[`DetachAnalyticsIdentifierData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/DetachAnalyticsIdentifierData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Removes the analytics identifiers from one or more sites.

***

### ~~xmc.xmapp.removeFavoriteSite~~

> **xmc.xmapp.removeFavoriteSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:298](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L298)

#### ~~params~~

> **params**: `Options`\<[`RemoveFavoriteSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RemoveFavoriteSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `unknown`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: unknown; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Removes a site from your list of favorites

***

### ~~xmc.xmapp.renameCollection~~

> **xmc.xmapp.renameCollection**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:255](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L255)

#### ~~params~~

> **params**: `Options`\<[`RenameCollectionData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RenameCollectionData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Changes the system name of a site collection.

***

### ~~xmc.xmapp.renameSite~~

> **xmc.xmapp.renameSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:338](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L338)

#### ~~params~~

> **params**: `Options`\<[`RenameSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/RenameSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `string`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: string; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Changes the system name of a site.

***

### ~~xmc.xmapp.sortCollections~~

> **xmc.xmapp.sortCollections**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:262](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L262)

#### ~~params~~

> **params**: `Options`\<[`SortCollectionsData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SortCollectionsData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

By assigning a sort value to site collection IDs, you can use this endpoint to apply an order by which collections are sorted in the Sites user interface and in Content Editor. The lower the sort value, the higher the site appears in the interface.

***

### ~~xmc.xmapp.sortSites~~

> **xmc.xmapp.sortSites**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:345](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L345)

#### ~~params~~

> **params**: `Options`\<[`SortSitesData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SortSitesData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

By assigning a sort value to site IDs, you can use this endpoint to apply an order by which sites are sorted in the Sites user interface and in Content Editor. The lower the sort value, the higher the site appears in the interface.

***

### ~~xmc.xmapp.updateCollection~~

> **xmc.xmapp.updateCollection**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:227](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L227)

#### ~~params~~

> **params**: `Options`\<[`UpdateCollectionData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UpdateCollectionData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`SiteCollection`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SiteCollection.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SiteCollection; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Updates the display name and the description of the site collection. To change the system name of a collection, see [rename a site collection](#tag/Collections/operation/Rename).

***

### ~~xmc.xmapp.updateHost~~

> **xmc.xmapp.updateHost**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:386](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L386)

#### ~~params~~

> **params**: `Options`\<[`UpdateHostData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UpdateHostData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Modifies the properties of a host.

***

### ~~xmc.xmapp.updateLanguage~~

> **xmc.xmapp.updateLanguage**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:291](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L291)

#### ~~params~~

> **params**: `Options`\<[`UpdateLanguageData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UpdateLanguageData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: `void`; `request`: `Request`; `response`: `Response`; \} \| (\{ data: void; error: undefined; \} \| \{ data: undefined; error: Language \| ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Updates a [language supported](https://doc.sitecore.com/xmc/en/users/xm-cloud/add-a-language-to-your-xm-cloud-environment.html#add-a-custom-language) by Sitecore XM Cloud.
           To update a language, you must provide the regional ISO code of the language. If you do not know the ISO code of the language, first retrieve the list of languages supported in Sitecore XM Cloud.

***

### ~~xmc.xmapp.updateSite~~

> **xmc.xmapp.updateSite**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:324](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L324)

#### ~~params~~

> **params**: `Options`\<[`UpdateSiteData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UpdateSiteData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`Site`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/Site.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: Site; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Updates various parameters of a site. To change the name of a site, see [rename a site](#tag/Sites/operation/Rename).

***

### ~~xmc.xmapp.updateSitemapConfiguration~~

> **xmc.xmapp.updateSitemapConfiguration**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:400](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L400)

#### ~~params~~

> **params**: `Options`\<[`UpdateSitemapConfigurationData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UpdateSitemapConfigurationData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`SitemapConfiguration`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/SitemapConfiguration.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: SitemapConfiguration; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Updates a [sitemap](https://doc.sitecore.com/xmc/en/developers/xm-cloud/configure-a-sitemap.html) configuration.

***

### ~~xmc.xmapp.uploadSiteThumbnail~~

> **xmc.xmapp.uploadSiteThumbnail**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:393](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L393)

#### ~~params~~

> **params**: `Options`\<[`UploadSiteThumbnailData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UploadSiteThumbnailData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`UploadMediaOutput`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/UploadMediaOutput.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: UploadMediaOutput; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Uploads an image to be used as [thumbnail](https://doc.sitecore.com/xmc/en/users/ea-xm-cloud/manage-sites.html#manage-general-site-settings) for a site when it is displayed in the [XM Cloud Sites application](https://doc.sitecore.com/xmc/en/users/xm-cloud/sites.html).

***

### ~~xmc.xmapp.validateCollectionName~~

> **xmc.xmapp.validateCollectionName**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:275](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L275)

#### ~~params~~

> **params**: `Options`\<[`ValidateCollectionNameData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ValidateCollectionNameData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`NameValidationResult`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/NameValidationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: NameValidationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Validates a site collection name to ensure it meets the required criteria. The validations applied to the collection name:
- Is a string and can't be null.
- Is unique.
- The length of the name is a maximum of 50 characters.
- Can't start or end with a space.
- Can't start with a dash.
- Can include Latin alphanumeric characters, spaces and dashes.

***

### ~~xmc.xmapp.validateSiteName~~

> **xmc.xmapp.validateSiteName**: `object`

Defined in: [packages/xmc/src/client-xmapp/augmentation.gen.ts:358](https://github.com/Sitecore/marketplace-sdk/blob/main/packages/xmc/src/client-xmapp/augmentation.gen.ts#L358)

#### ~~params~~

> **params**: `Options`\<[`ValidateSiteNameData`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/ValidateSiteNameData.md), `boolean`, `unknown`\>

#### ~~response~~

> **response**: \{ `data`: [`NameValidationResult`](../@sitecore-marketplace-sdk/namespaces/Xmapp/type-aliases/NameValidationResult.md); `request`: `Request`; `response`: `Response`; \} \| (\{ data: NameValidationResult; error: undefined; \} \| \{ data: undefined; error: ProblemDetails; \}) & \{ request: Request; response: Response; \}

#### Deprecated

The 'xmc.xmapp' namespace is deprecated. Use 'xmc.sites' or 'xmc.pages' instead. Will be removed in later version.

Validates a site name to ensure it meets the required criteria. The validations applied to the site name:
- Is a string and can't be null.
- Is unique.
- The length of the name is a maximum of 50 characters.
- Can't start or end with a space.
- Can't start with a dash.
- Can include Latin alphanumeric characters, spaces and dashes.
