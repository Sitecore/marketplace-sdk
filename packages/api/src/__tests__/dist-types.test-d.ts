import { describe, expectTypeOf, test } from 'vitest';

// The declaration files of the built entry points. Each entry has its own file, so a type that
// two files declare apart must still be one type to an app that imports both. `pnpm test` builds
// the package first.
import type * as Root from '../../dist/index';
import type * as Server from '../../dist/server';
import type * as SitesEntry from '../../dist/sites';

describe('the declaration files of the entry points', () => {
  test('declare one APIError, whichever entry point an app imports it from', () => {
    expectTypeOf<Server.APIError>().toEqualTypeOf<Root.APIError>();
  });

  test('declare one API client, one client per API and one transport', () => {
    expectTypeOf<Server.APIClient>().toEqualTypeOf<Root.APIClient>();
    expectTypeOf<SitesEntry.SitesClient>().toEqualTypeOf<Root.SitesClient>();
    expectTypeOf<ReturnType<typeof Server.httpTransport>>().toEqualTypeOf<Root.Transport>();
    expectTypeOf<
      Parameters<typeof SitesEntry.createSitesClient>[0]
    >().toEqualTypeOf<Root.Transport>();
  });
});
