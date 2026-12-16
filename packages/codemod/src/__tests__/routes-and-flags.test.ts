import { describe, expect, it } from 'vitest';
import { code, migrate, migrateOne } from './harness.js';

describe('the route APIs', () => {
  it('renames emitRouteEvent() to setRoute() and drops the await', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function sync(client: ClientSDK | null, untyped: any, path: string) {
        await client?.emitRouteEvent(path);
        if (client) {
          client.emitRouteEvent(path + location.search);
        }
        void untyped.emitRouteEvent('/settings');
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function sync(client: ClientSDK | null, untyped: any, path: string) {
        client?.setRoute(path);
        if (client) {
          client.setRoute(path + location.search);
        }
        void untyped.setRoute('/settings');
      }
    `);
  });

  it('flags a promise chain on emitRouteEvent()', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export const sync = (client: ClientSDK, path: string) => {
        client.emitRouteEvent(path).catch(() => {});
      };
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export const sync = (client: ClientSDK, path: string) => {
        // TODO(v1): setRoute() is synchronous and returns nothing. Remove what is chained to it.
        client.setRoute(path).catch(() => {});
      };
    `);
  });

  it('leaves an emitRouteEvent() of another object alone', () => {
    const input = code`
      const router = { emitRouteEvent: async (path: string) => path };

      export const sync = () => router.emitRouteEvent('/home');
    `;
    expect(migrateOne(input)).toBe(input);
  });

  it('flags the two queries that are gone', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK) {
        try {
          await client.query('host.route');
          const user = await client.query('host.user');
          return user.data?.name;
        } catch {
          return undefined;
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK) {
        try {
          // TODO(v1): The 'host.route' query is removed: no host ever answered it. For clicks on the app's top-bar items use client.on('host.route', ({ route }) => …).
          await client.query('host.route');
          // TODO(v1): The 'host.user' query is removed. Read the user from client.query('host.state') (its userInfo), or use client.query('application.context').
          const user = await client.query('host.user');
          return user?.name;
        } catch {
          return undefined;
        }
      }
    `);
  });
});

describe('what the codemod only flags', () => {
  const globalHint =
    '// TODO(v1): window.sitecore_marketplace__clientSdk is no longer set. Keep the ClientSDK instance yourself and pass it to the code that needs it.';

  it('flags every spelling of the window global', () => {
    const input = code`
      export function clients() {
        const a = (window as any).sitecore_marketplace__clientSdk;
        const b = window['sitecore_marketplace__clientSdk' as any];
        const c = (globalThis as any).sitecore_marketplace__clientSdk?.host;
        return [a, b, c];
      }
    `;
    expect(migrateOne(input)).toBe(code`
      export function clients() {
        ${globalHint}
        const a = (window as any).sitecore_marketplace__clientSdk;
        ${globalHint}
        const b = window['sitecore_marketplace__clientSdk' as any];
        ${globalHint}
        const c = (globalThis as any).sitecore_marketplace__clientSdk?.host;
        return [a, b, c];
      }
    `);
  });

  it('flags a top-bar icon that is not a string, also when the items live in another file', () => {
    const { output, todos } = migrate({
      'navbar.ts': code`
        const logo = document.createElement('img');

        export const navbar = {
          appLogo: 'logo.svg',
          appName: 'App',
          menu: [
            { label: 'Home', link: '/', icon: logo },
            { label: 'Help', link: '/help', icon: 'help' },
          ],
          helpLinks: [],
        };

        export const unrelated = { icon: logo };
      `,
      'main.ts': code`
        import { ClientSDK } from '@sitecore-marketplace-sdk/client';
        import { navbar } from './navbar';

        export const start = () => ClientSDK.init({ target: window.parent, navbarItems: navbar });
      `,
    });

    expect(output['navbar.ts']).toContain(
      "// TODO(v1): A top-bar icon must be a string (an icon URL or name) in 1.0: a DOM element can't be sent to the host.\n    { label: 'Home', link: '/', icon: logo },",
    );
    expect(todos).toEqual({ 'navbar.ts': 1, 'main.ts': 0 });
  });

  it('flags code that compares the error messages of 0.x', () => {
    const input = code`
      import { CoreError } from '@sitecore-marketplace-sdk/client';

      export function isTimeout(error: CoreError) {
        if (error.message === 'Request timed out') return true;
        return error.message.includes('method is not implemented') || /Request timed out/.test(error.message);
      }

      export const label = 'Request timed out';
    `;
    const hint =
      '// TODO(v1): Error messages changed in 1.0: they name the action and the timeout. Compare error.code with an ErrorCode instead.';
    expect(migrateOne(input)).toBe(code`
      import { CoreError } from '@sitecore-marketplace-sdk/client';

      export function isTimeout(error: CoreError) {
        ${hint}
        if (error.message === 'Request timed out') return true;
        ${hint}
        return error.message.includes('method is not implemented') || /Request timed out/.test(error.message);
      }

      export const label = 'Request timed out';
    `);
  });
});
