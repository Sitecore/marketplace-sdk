import { afterEach, describe, expect, it } from 'vitest';
import { createClient } from '@hey-api/openapi-ts';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import {
  defaultNamespaceTransformerConfig,
  defineNamespaceTransformerConfig,
} from '../namespace-transformer';
import { defineHttpClientConfig } from '../http-client';
import { defaultSchemaPatcherConfig, defineSchemaPatcherConfig } from '../schema-patcher';
import { resolveHttpClientModule } from '../../generator-output';
import { addTimeoutOption, namespaceSource } from '../namespace';

const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

const schema = {
  openapi: '3.0.3',
  info: { title: 'Marketplace generator regression', version: '1.0.0' },
  servers: [{ url: 'https://original.example.com' }],
  components: {
    schemas: {
      Widget: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          status: { type: 'string', enum: ['active', 'inactive'] },
        },
      },
    },
  },
  paths: {
    '/reserved': {
      get: {
        operationId: 'client',
        responses: { '200': { description: 'Reserved name' } },
      },
    },
    '/widgets': {
      get: {
        operationId: 'list-widgets',
        summary: 'List widgets',
        responses: {
          '200': {
            description: 'Widgets',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Widget' } } },
          },
        },
      },
      post: {
        operationId: 'oldCreateName',
        'x-sc-sdk': { operationName: 'createWidget' },
        responses: { '204': { description: 'Created' } },
      },
    },
    '/excluded': {
      'x-sc-sdk': { generate: false },
      get: {
        operationId: 'excludedOperation',
        responses: { '200': { description: 'Excluded' } },
      },
      post: {
        operationId: 'includedOverride',
        'x-sc-sdk': { generate: true },
        responses: { '204': { description: 'Included' } },
      },
    },
  },
};

describe('Hey API 0.99 plugin registration', () => {
  it.each([defaultNamespaceTransformerConfig, defaultSchemaPatcherConfig])('registers the current handler and dependencies for $name', (config) => {
    expect(config.handler).toBeTypeOf('function');
    expect(config.dependencies).toBeInstanceOf(Array);
    expect(config.config).toBeDefined();
    expect(config).not.toHaveProperty('_handler');
    expect(config).not.toHaveProperty('_dependencies');
    expect(config).not.toHaveProperty('_handlerLegacy');
  });

  it('keeps user options inside the normalized config', () => {
    const plugin = defineNamespaceTransformerConfig({ namespace: 'Skills', timeoutOptions: true });
    expect(plugin.name).toBe('@sitecore-marketplace/namespace-transformer');
    expect(plugin.config).toMatchObject({
      namespace: 'Skills',
      timeoutOptions: true,
      output: 'client',
    });
  });
});

describe('actual Hey API generation', () => {
  it.each([
    { namespace: 'Skills' },
    { namespace: 'ApiTypes' },
    { namespace: '' },
    { namespace: 'Skills', timeoutOptions: true },
    { namespace: '', timeoutOptions: true },
  ])(
    'generates and typechecks one tree for "$namespace" (timeoutOptions: $timeoutOptions)',
    async ({ namespace, timeoutOptions }) => {
      const root = mkdtempSync(join(tmpdir(), 'marketplace-generator-'));
      temporaryDirectories.push(root);
      const output = join(root, 'generated');

      await createClient({
        input: structuredClone(schema),
        output: { path: output, postProcess: [], module: { resolve: resolveHttpClientModule } },
        plugins: [
          defineSchemaPatcherConfig({ baseUrl: 'https://override.example.com/authoring' }),
          defineHttpClientConfig(),
          '@hey-api/schemas',
          { name: '@hey-api/sdk', client: false },
          { name: '@hey-api/typescript', enums: 'javascript' },
          defineNamespaceTransformerConfig({ namespace, ...(timeoutOptions ? { timeoutOptions } : {}) }),
        ],
      });

      const sdk = readFileSync(join(output, 'sdk.gen.ts'), 'utf8');
      const types = readFileSync(join(output, 'types.gen.ts'), 'utf8');
      const index = readFileSync(join(output, 'index.ts'), 'utf8');
      expect(sdk).toContain('export const listWidgets');
      expect(sdk).toContain('export const createWidget');
      expect(sdk).toContain('export const includedOverride');
      expect(sdk).not.toContain('excludedOperation');
      expect(sdk).not.toContain('oldCreateName');
      expect(sdk.includes('timeoutMs?: number')).toBe(Boolean(timeoutOptions));
      expect(types).toContain('sitecoreContextId?: string');
      expect(types).toContain('https://override.example.com/authoring');
      // No client is created when the module loads: every function takes one.
      expect(existsSync(join(output, 'client.gen.ts'))).toBe(false);
      expect(existsSync(join(output, 'augmentation.gen.ts'))).toBe(false);
      expect(sdk).not.toContain('./client.gen');
      expect(sdk).toContain('client: Client;');
      expect(sdk).not.toContain('client?: Client');
      expect(sdk).toContain('options.client.get');
      if (namespace) {
        expect(types).toContain(`export namespace ${namespace}`);
        expect(sdk).toContain(`import type { ${namespace} }`);
        expect(index).toContain(`export { ${namespace} }`);
      } else {
        expect(types).not.toContain('export namespace');
      }

      const generatedFiles = readdirSync(output)
        .filter((file) => file.endsWith('.ts'))
        .map((file) => join(output, file));
      const program = ts.createProgram(generatedFiles, {
        noEmit: true,
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        skipLibCheck: true,
      });
      const diagnostics = ts.getPreEmitDiagnostics(program);
      expect(
        diagnostics.map((diagnostic) =>
          ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
        ),
      ).toEqual([]);
    },
    30000,
  );
});

describe('timeout options renderer', () => {
  const options =
    'export type Options<TData extends TDataShape = TDataShape, ThrowOnError extends boolean = boolean> = ClientOptions<TData, ThrowOnError> & { client?: Client };';

  it('adds timeoutMs while preserving generic parameters', () => {
    const output = addTimeoutOption(options);
    expect(output).toContain('timeoutMs?: number');
    expect(output).toContain('ThrowOnError extends boolean = boolean');
    expect(output).toContain('ClientOptions<TData, ThrowOnError>');
  });

  it('extends an existing intersection without adding parentheses', () => {
    const intersection =
      'export type Options<TData> = Base<TData> & { client?: Client; meta?: Record<string, unknown> };';
    const output = addTimeoutOption(intersection);
    expect(output).not.toMatch(/=\s*\(/);
    expect(output).not.toContain(') &');
    expect(output.match(/&/g)).toHaveLength(2);
    expect(output).toContain('timeoutMs?: number');
  });

  it('extends a non-intersection Options type', () => {
    const output = addTimeoutOption('export type Options<TData> = Base<TData>;');
    expect(output).toContain('Base<TData> & {');
    expect(output).toContain('timeoutMs?: number');
  });

  it('leaves files without an Options type unchanged', () => {
    const source = 'export type Widget = { name: string };';
    expect(addTimeoutOption(source)).toBe(source);
  });
});

describe('namespace renderer', () => {
  it('preserves renamed imports and file-level imports', () => {
    const sdk = namespaceSource(
      "import type { ClientOptions as Options } from './types.gen'; export type Config = Options;",
      'Skills',
      false,
    );
    expect(sdk).toContain('type Options = Skills.ClientOptions');
    const types = namespaceSource(
      "import type { External } from 'external'; export type Widget = External;",
      'Skills',
      true,
    );
    expect(types.indexOf('import type')).toBeLessThan(types.indexOf('export namespace'));
    expect(types).toContain('export type Widget = External');
  });
});
