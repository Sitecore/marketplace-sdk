import { describe, expect, it } from 'vitest';
import { code, errors1x, migrateOne } from './harness.js';

const PASSED_ON =
  '// TODO(v1): This now resolves with the data itself, not with { data, error, isError }, and rejects on failure. Check the code that uses it.';

const UNGUARDED =
  '// TODO(v1): query() now throws a CoreError when the request fails (0.x resolved with isError). Catch it here or in the caller.';
const GENERIC =
  '// TODO(v1): query() now returns the data itself and throws a CoreError on failure. Replace .data, .error and .isError on this result: the value is the data, and a failure goes to try/catch.';

describe('query() returns the data', () => {
  it('reads the value where the code read .data', () => {
    const input = code`
      import { ClientSDK, type PagesContext } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK | null, show: (value: unknown) => void) {
        try {
          const result = await client?.query('pages.context');
          const page = result?.data as PagesContext;
          show(page);
          show(result?.data?.pageInfo?.id);
          show(result!.data!.siteInfo);
        } catch (err) {
          show(err);
        }
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK, type PagesContext } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK | null, show: (value: unknown) => void) {
        try {
          const result = await client?.query('pages.context');
          const page = result as PagesContext;
          show(page);
          show(result?.pageInfo?.id);
          show(result!.siteInfo);
        } catch (err) {
          show(err);
        }
      }
    `);
  });

  it('keeps an optional chain whole', () => {
    const input = code`
      export async function load(client: any) {
        try {
          const result = await client?.query('application.context');
          return [result?.data.id, result?.data[0], result?.data, (await client.query('host.state')).data];
        } catch {
          return [];
        }
      }
    `;
    expect(migrateOne(input)).toContain(
      "return [result?.id, result?.[0], result, (await client.query('host.state'))];",
    );
  });

  it('turns the 0.x isError check into try/catch', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, showError: (error: unknown) => void) {
        const res = await client.query('application.context');
        if (res.isError) {
          showError(res.error);
          return undefined;
        }
        const app = res.data!;
        return app.id;
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, showError: (error: unknown) => void) {
        let res;
        try {
          res = await client.query('application.context');
        } catch (error) {
          showError(error);
          return undefined;
        }
        const app = res!;
        return app.id;
      }
    `);
  });

  it('turns a destructured { data, error } into try/catch, and types the error where it is read', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function read(client: ClientSDK) {
        const { data, error } = await client.query('application.urlState');
        if (error) return { view: null, result: error.message };
        return { view: data?.state, result: 'read' };
      }

      export async function readAgain(client: ClientSDK, describe: (error: unknown) => string) {
        const { data: saved, error: failure } = await client.query('application.urlState');
        if (failure) {
          return describe(failure);
        }
        return JSON.stringify(saved?.state ?? null);
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function read(client: ClientSDK) {
        let data;
        try {
          data = await client.query('application.urlState');
        } catch (caught) {
          const error = caught as Error;
          return { view: null, result: error.message };
        }
        return { view: data?.state, result: 'read' };
      }

      export async function readAgain(client: ClientSDK, describe: (error: unknown) => string) {
        let saved;
        try {
          saved = await client.query('application.urlState');
        } catch (failure) {
          return describe(failure);
        }
        return JSON.stringify(saved?.state ?? null);
      }
    `);
  });

  it('writes no cast of the error in JavaScript', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function read() {
        const client = await ClientSDK.init({ target: window.parent });
        const { data, error } = await client.query('application.urlState');
        if (error) return { view: null, result: error.message };
        const res = await client.query('application.urlState');
        if (res.isError) return { view: null, result: res.error.message };
        return { view: data?.state ?? res.data?.state, result: 'read' };
      }
    `;
    expect(migrateOne(input, 'app.js')).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function read() {
        const client = await ClientSDK.init({ target: window.parent });
        let data;
        try {
          data = await client.query('application.urlState');
        } catch (error) {
          return { view: null, result: error.message };
        }
        let res;
        try {
          res = await client.query('application.urlState');
        } catch (error) {
          return { view: null, result: error.message };
        }
        return { view: data?.state ?? res?.state, result: 'read' };
      }
    `);
  });

  it('takes the data out of a destructuring that only read data', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function state(client: ClientSDK) {
        try {
          const { data } = await client.query('host.state');
          const { data: ctx } = await client.query('application.context');
          return [data, ctx?.id];
        } catch {
          return [];
        }
      }
    `;
    const output = migrateOne(input);

    expect(output).toContain("const data = await client.query('host.state');");
    expect(output).toContain("const ctx = await client.query('application.context');");
  });

  it('takes the data out of a destructuring with an empty object for a missing client', () => {
    const input = code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function readState(client: ClientSDK | null) {
        const { data } = (await client?.query('application.urlState')) ?? {};
        return data?.state ?? null;
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function readState(client: ClientSDK | null) {
        ${UNGUARDED}
        const data = await client?.query('application.urlState');
        return data?.state ?? null;
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('says so when nothing catches the error the query can now throw', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK) {
        const res = await client.query('application.context');
        return res.data?.id;
      }

      export const guarded = (client: ClientSDK) =>
        client.query('application.context').then((res) => res.data?.id).catch(() => undefined);
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK) {
        ${UNGUARDED}
        const res = await client.query('application.context');
        return res?.id;
      }

      export const guarded = (client: ClientSDK) =>
        client.query('application.context').then((res) => res?.id).catch(() => undefined);
    `);
  });

  it('keeps the code and flags it when the result is used in a way it does not understand', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, log: (value: unknown) => void) {
        const res = await client.query('application.context');
        log(res);
        if (res.isError) log(res.error);
        else log(res.data);

        const later = await client.query('host.state');
        if (later.isLoading) return later.refetch();

        const { data, status } = await client.query('site.context');
        return client.query('pages.context') || [data, status];
      }
    `;
    const output = migrateOne(input);

    expect(output.replace(/^[ \t]*\/\/ TODO\(v1\).*\n/gm, '')).toBe(input);
    expect(output.split('\n').filter((line) => line.trim() === GENERIC)).toHaveLength(3);
    expect(output).toContain(
      '// TODO(v1): This now resolves with the data itself, not with { data, error, isError }, and rejects on failure. Check the code that uses it.',
    );
  });

  it('takes code that reads no field of the 0.x result, and passes nothing on, for migrated', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, show: (value: unknown) => void) {
        try {
          const app = await client.query('application.context');
          const { state } = await client.query('application.urlState');
          show([app.id, state]);
          return await client.query('pages.context').then((page) => page.pageInfo);
        } catch {
          return undefined;
        }
      }
    `;
    expect(migrateOne(input)).toBe(input);
  });

  it('flags a query whose value goes straight to other code, and every query that nothing catches', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, setContext: (value: any) => void) {
        setContext(await client.query('application.context'));
        const res = await client.query('host.state');
        setContext(res);
        client.query('site.context').then((site) => setContext(site));
        return client.query('pages.context');
      }
    `;
    const output = migrateOne(input);
    // A variable that is only passed on as a whole is what the .data rewrite leaves, so it can't
    // be told from migrated code: only the missing catch is flagged there.
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, setContext: (value: any) => void) {
        ${PASSED_ON}
        ${UNGUARDED}
        setContext(await client.query('application.context'));
        ${UNGUARDED}
        const res = await client.query('host.state');
        setContext(res);
        ${UNGUARDED}
        client.query('site.context').then((site) => setContext(site));
        ${PASSED_ON}
        return client.query('pages.context');
      }
    `);
    expect(migrateOne(output)).toBe(output);
  });

  it('takes what its own .data rewrite leaves for migrated on a second run', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function load(client: ClientSDK, show: (value: unknown) => void) {
        try {
          const res = await client.query('application.context');
          show(res.data);
          show((await client.query('host.state')).data);
          await client.query('site.context').then((site) => show(site.data));
        } catch {
          show(null);
        }
      }
    `;
    const output = migrateOne(input);
    expect(output).toContain('show(res);');
    expect(output).toContain("show((await client.query('host.state')));");
    expect(output).toContain('.then((site) => show(site));');
    expect(output).not.toContain('TODO(v1)');
    expect(migrateOne(output)).toBe(output);
  });

  it('flags a then() chain that nothing catches: the query can reject now', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export function load(client: ClientSDK, show: (value: unknown) => void) {
        client.query('application.context').then((res) => show(res.data));
        client.query('host.state').then((res) => show(res.data)).catch(() => show(null));
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export function load(client: ClientSDK, show: (value: unknown) => void) {
        ${UNGUARDED}
        client.query('application.context').then((res) => show(res));
        client.query('host.state').then((res) => show(res)).catch(() => show(null));
      }
    `);
  });

  it('flags the callbacks query() no longer takes', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export const load = (client: ClientSDK) =>
        client.query('host.state', { onError: (error) => console.error(error) });
    `;
    expect(migrateOne(input)).toContain(
      '// TODO(v1): query() no longer takes onSuccess or onError. Use the value it returns, and try/catch for a failure.',
    );
  });
});

describe('mutate() without callbacks', () => {
  it('keeps the 0.x behaviour of onSuccess and onError with then() and catch()', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function save(client: ClientSDK, done: () => void, failed: (error: Error) => void) {
        await client.mutate('application.urlState', {
          params: { state: { tab: 'seo' } },
          onSuccess: done,
          onError: (error) => failed(error),
        });
        await client.mutate('pages.reloadCanvas', { onSuccess: () => done() });
        await client.mutate('pages.context', { params: { itemId: '1' }, onError: failed });
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function save(client: ClientSDK, done: () => void, failed: (error: Error) => void) {
        await client.mutate('application.urlState', {
          params: { state: { tab: 'seo' } },
        }).then((data) => {
          done();
          return data;
        }).catch((error) => {
          ((error) => failed(error))(error);
          throw error;
        });
        await client.mutate('pages.reloadCanvas').then((data) => {
          done();
          return data;
        });
        await client.mutate('pages.context', { params: { itemId: '1' } }).catch((error) => {
          failed(error);
          throw error;
        });
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('calls a callback the way 0.x did: with ?. when it may be missing, and with no argument when it takes none', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      interface Props {
        onSaved?: (data: unknown) => void;
        onFailed?: () => void;
      }

      export async function save(client: ClientSDK, props: Props, log: (value: unknown) => void) {
        const onSuccess = (data: unknown) => log(data);
        await client.mutate('pages.reloadCanvas', { onSuccess: props.onSaved, onError: props.onFailed });
        await client.mutate('pages.reloadCanvas', { onSuccess, onError: async () => log('failed') });
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      interface Props {
        onSaved?: (data: unknown) => void;
        onFailed?: () => void;
      }

      export async function save(client: ClientSDK, props: Props, log: (value: unknown) => void) {
        const onSuccess = (data: unknown) => log(data);
        await client.mutate('pages.reloadCanvas').then((data) => {
          props.onSaved?.(data);
          return data;
        }).catch((error) => {
          props.onFailed?.();
          throw error;
        });
        await client.mutate('pages.reloadCanvas').then((data) => {
          onSuccess(data);
          return data;
        }).catch((error) => {
          (async () => log('failed'))();
          throw error;
        });
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('leaves a mutate() without callbacks, and the result of a mutation, as they are', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function save(client: ClientSDK, other: { mutate(key: string, options: { onSuccess(): void }): void }) {
        const result = await client.mutate('application.urlState', { params: { state: null } });
        other.mutate('application.urlState', { onSuccess() {} });
        return result.ok;
      }
    `;
    expect(migrateOne(input)).toBe(input);
  });
});
