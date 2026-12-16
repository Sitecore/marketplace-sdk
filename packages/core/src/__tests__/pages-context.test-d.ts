import { describe, expectTypeOf, test } from 'vitest';
import type { EventMap, PageInfoPageVersion, PagesContext, PagesContextPageInfo, PagesContextSiteInfo } from '../index';

/** `true` when a type accepts any property name, as the 0.x context types did. */
type HasIndexSignature<T> = string extends keyof T ? true : false;

declare const context: PagesContext;

describe('Pages context types', () => {
  test('accept only the fields they declare, at every level', () => {
    expectTypeOf<HasIndexSignature<PagesContext>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<PagesContextSiteInfo>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<PagesContextPageInfo>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<PageInfoPageVersion>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<PagesContextSiteInfo['properties']>>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<PagesContextSiteInfo['permissions']>>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<PagesContextSiteInfo['pointOfSale']>[number]>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<PageInfoPageVersion['template']>>>().toEqualTypeOf<false>();
    expectTypeOf<HasIndexSignature<NonNullable<PageInfoPageVersion['publishing']>>>().toEqualTypeOf<false>();

    // @ts-expect-error not a field of the context
    void context.site;
    // @ts-expect-error a typo of startItemId
    void context.siteInfo?.startItemID;
    // @ts-expect-error not a field of the page's lock
    void context.pageInfo?.locking?.lockedBy;
  });

  test('declare what Pages sends', () => {
    expectTypeOf(context.siteInfo?.hostnames).toEqualTypeOf<string[] | undefined>();
    expectTypeOf(context.siteInfo?.mediaRoot).toEqualTypeOf<string | undefined>();
    expectTypeOf(context.pageInfo?.hasPresentation).toEqualTypeOf<boolean | undefined>();
    expectTypeOf(context.pageInfo?.templateId).toEqualTypeOf<string | null | undefined>();
    expectTypeOf(context.pageInfo?.versions).toEqualTypeOf<PageInfoPageVersion[] | undefined>();
  });

  test('have no any: a part without a described shape is unknown', () => {
    expectTypeOf(context.pageInfo?.fields).toBeUnknown();
    expectTypeOf(context.pageInfo?.layoutEditingKind).toBeUnknown();
    expectTypeOf(context.siteInfo?.errorPagesConfiguration).toBeUnknown();
  });

  test('are the payload of the pages.context event', () => {
    expectTypeOf<EventMap['pages.context']>().toEqualTypeOf<PagesContext>();
  });
});
