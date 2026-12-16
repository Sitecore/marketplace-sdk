import { describe, expect, it } from 'vitest';
import { code, errors1x, migrateOne } from './harness.js';

const AWAITED =
  '// TODO(v1): watch() returns at once, and the handler gets the current value when the host answers. In 0.x the await waited for that value: code below this line that needs it belongs in the handler.';

describe('query with subscribe', () => {
  it('turns a subscribed pages.context query into watch()', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function follow(client: ClientSDK, render: (ctx: unknown) => void) {
        const result = await client.query('pages.context', {
          subscribe: true,
          onSuccess: (data) => {
            render(data);
          },
          onError: (error) => console.error(error),
        });
        return () => result.unsubscribe?.();
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function follow(client: ClientSDK, render: (ctx: unknown) => void) {
        ${AWAITED}
        const result = client.watch('pages.context', (data) => {
          render(data);
        }, { onError: (error) => console.error(error) });
        return () => result?.();
      }
    `);
  });

  it('handles the shape of the 0.x README: a destructured unsubscribe, and no await', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function readme(client: ClientSDK | null, render: (ctx: unknown) => void) {
        const { unsubscribe } = await client!.query('pages.context', { subscribe: true, onSuccess: render });
        client?.query('pages.context', { onSuccess: render, subscribe: true });
        unsubscribe?.();
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function readme(client: ClientSDK | null, render: (ctx: unknown) => void) {
        ${AWAITED}
        const unsubscribe = client!.watch('pages.context', render);
        client?.watch('pages.context', render);
        unsubscribe?.();
      }
    `);
  });

  it('keeps the code and says why when the result is used for more than unsubscribe', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function both(client: ClientSDK, render: (ctx: unknown) => void) {
        const result = await client.query('pages.context', { subscribe: true, onSuccess: render });
        render(result.data);
        return result.unsubscribe;
      }
    `;
    const output = migrateOne(input);

    expect(output).toContain("await client.query('pages.context', { subscribe: true, onSuccess: render })");
    expect(output).toContain('// TODO(v1): The result of this query is used for more than unsubscribe.');
    expect(output).not.toContain("client.watch('pages.context', render");
  });

  it('drops subscribe from host.state, which no host sends updates for', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function state(client: ClientSDK) {
        await client.query('host.state', { subscribe: true });
        await client.query('host.state', { subscribe: true, timeoutMs: 500 });
        await client.query('host.state', { subscribe: true, onSuccess: console.log });
      }
    `;
    const output = migrateOne(input);

    expect(output).toContain("await client.query('host.state');");
    expect(output).toContain("await client.query('host.state', { timeoutMs: 500 });");
    // With callbacks the behaviour would change, so the call stays and is flagged.
    expect(output).toContain("await client.query('host.state', { subscribe: true, onSuccess: console.log });");
    expect(output).toContain("// TODO(v1): host.state can't be watched: no host sends updates for it.");
  });
});

describe('subscribe()', () => {
  it('becomes on() with the handler', () => {
    const input = code`
      import { ClientSDK, type ContentFieldsUpdatedData } from '@sitecore-marketplace-sdk/client';

      export function fields(client: ClientSDK, onFields: (data: ContentFieldsUpdatedData) => void) {
        const off = client.subscribe('pages.content.fieldsUpdated', { onData: onFields });
        const offLayout = client.subscribe('pages.content.layoutUpdated', {
          onData: (data) => {
            console.log(data.layout.type);
          },
        });
        return () => (off(), offLayout());
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK, type ContentFieldsUpdatedData } from '@sitecore-marketplace-sdk/client';

      export function fields(client: ClientSDK, onFields: (data: ContentFieldsUpdatedData) => void) {
        const off = client.on('pages.content.fieldsUpdated', onFields);
        const offLayout = client.on('pages.content.layoutUpdated', (data) => {
          console.log(data.layout.type);
        });
        return () => (off(), offLayout());
      }
    `);
  });

  it('says where onError went, also on a client typed any', () => {
    const input = code`
      export function fields(client: any) {
        return (client as any).subscribe('pages.content.fieldsUpdated', {
          onData: (data: unknown) => console.log(data),
          onError: (error: Error) => console.error(error),
        });
      }
    `;
    expect(migrateOne(input)).toBe(code`
      export function fields(client: any) {
        // TODO(v1): on() has no onError. In 0.x it only received errors thrown by your own handler: catch those inside the handler.
        return (client as any).on('pages.content.fieldsUpdated', (data: unknown) => console.log(data));
      }
    `);
  });

  it('leaves the subscribe() of other libraries alone', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      interface Observable {
        subscribe(next: { onData: () => void }): void;
        query(sql: string, options?: { subscribe: boolean }): Promise<{ data: string[] }>;
      }

      export async function other(client: ClientSDK, stream: Observable, untyped: any) {
        stream.subscribe({ onData: () => {} });
        untyped.subscribe('topic', { onData: () => {} });
        const rows = await stream.query('select 1', { subscribe: true });
        const more = await untyped.query('select 2');
        return [client, rows.data, more.data];
      }
    `;
    expect(migrateOne(input)).toBe(input);
  });
});

describe('the events option of init()', () => {
  it('moves the handlers to on() after init: onPageContextUpdate got the updates only', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(render: (ctx: unknown) => void, navigate: (to: string) => void) {
        const client = await ClientSDK.init({
          target: window.parent,
          events: {
            onPageContextUpdate: render,
            onRouteUpdate: (route) => navigate(route),
          },
        });
        return client;
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(render: (ctx: unknown) => void, navigate: (to: string) => void) {
        const client = await ClientSDK.init({
          target: window.parent,
        });
        client.on('pages.context', render);
        client.on('host.route', ({ route }) => navigate(route));
        return client;
      }
    `);
  });

  it('keeps an async route handler async', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(navigate: (to: string) => Promise<void>) {
        const client = await ClientSDK.init({
          target: window.parent,
          events: {
            onRouteUpdate: async (route) => {
              await navigate(route);
            },
          },
        });
        return client;
      }
    `;
    const output = migrateOne(input);
    expect(output).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(navigate: (to: string) => Promise<void>) {
        const client = await ClientSDK.init({
          target: window.parent,
        });
        client.on('host.route', async ({ route }) => {
          await navigate(route);
        });
        return client;
      }
    `);
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('wraps a route handler that is not a simple arrow function', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(navigate: (to: string) => void) {
        let client: ClientSDK;
        client = await ClientSDK.init({ target: window.parent, events: { onRouteUpdate: navigate } });
        const second = await ClientSDK.init({ events: { onRouteUpdate: (path: string) => navigate(path) }, target: window.parent });
        const third = await ClientSDK.init({ target: window.parent, events: { onRouteUpdate: (to) => navigate(to) } });
        return [client, second, third];
      }
    `;
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(navigate: (to: string) => void) {
        let client: ClientSDK;
        client = await ClientSDK.init({ target: window.parent });
        client.on('host.route', ({ route }) => navigate(route));
        const second = await ClientSDK.init({ target: window.parent });
        second.on('host.route', ({ route }) => ((path: string) => navigate(path))(route));
        const third = await ClientSDK.init({ target: window.parent });
        third.on('host.route', ({ route: to }) => navigate(to));
        return [client, second, third];
      }
    `);
  });

  it('flags events it can not move: a config object built elsewhere, or a client that is not kept', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      const config = {
        target: window.parent,
        events: {
          onRouteUpdate: () => {},
        },
      };

      export const fromConfig = () => ClientSDK.init(config);
      export const notKept = () => ClientSDK.init({ target: window.parent, events: { onRouteUpdate: () => {} } });
    `;
    const hint =
      "// TODO(v1): init() no longer takes events. After init, use client.on('pages.context', handler) for onPageContextUpdate (client.watch() to also get the current value) and client.on('host.route', ({ route }) => …) for onRouteUpdate.";
    expect(migrateOne(input)).toBe(code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      const config = {
        target: window.parent,
        ${hint}
        events: {
          onRouteUpdate: () => {},
        },
      };

      export const fromConfig = () => ClientSDK.init(config);
      ${hint}
      export const notKept = () => ClientSDK.init({ target: window.parent, events: { onRouteUpdate: () => {} } });
    `);
  });
});

describe('handlers with text that spans lines', () => {
  // The indentation inside a string or a template that spans lines is part of its value.
  const template = (text: string) => text.slice(text.indexOf('`page'), text.indexOf('`);') + 1);

  it('moves a subscribed handler without re-indenting its template', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function follow(client: ClientSDK, log: (text: string) => void) {
        const result = await client.query('pages.context', {
          subscribe: true,
          onSuccess: (data) => {
            log(\`page
              \${String(data)}\`);
          },
        });
        return () => result.unsubscribe?.();
      }
    `;
    const output = migrateOne(input);
    expect(output).toContain("client.watch('pages.context'");
    expect(template(output)).toBe(template(input));
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });

  it('lifts an init handler without re-indenting its template', () => {
    const input = code`
      import { ClientSDK } from '@sitecore-marketplace-sdk/client';

      export async function start(log: (text: string) => void) {
        const client = await ClientSDK.init({
          target: window.parent,
          events: {
            onPageContextUpdate: (context) => {
              log(\`page
                \${String(context)}\`);
            },
          },
        });
        return client;
      }
    `;
    const output = migrateOne(input);
    expect(output).toContain("client.on('pages.context'");
    expect(template(output)).toBe(template(input));
    expect(errors1x({ 'app.ts': output })).toEqual([]);
  });
});
