import { describe, expect, it } from 'vitest';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

import * as api from '../index';

const index = join(dirname(fileURLToPath(import.meta.url)), '..', 'index.ts');

// Vitest strips types, so the type exports are read with the compiler.
function exportedNames(): string[] {
  const program = ts.createProgram([index], {
    noEmit: true,
    strict: true,
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    types: [],
  });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(index);
  const symbol = source && checker.getSymbolAtLocation(source);
  if (!symbol) throw new Error('index.ts has no exports');
  return checker
    .getExportsOfModule(symbol)
    .map((exported) => exported.getName())
    .sort();
}

describe('package exports', () => {
  it('exports the API client of an app, the host transport and one namespace of types per API', () => {
    const namespaces = [
      'Agent',
      'Authoring',
      'Content',
      'ContentTransfer',
      'Pages',
      'Search',
      'Sites',
      'Skills',
    ];
    expect(exportedNames()).toEqual(
      [
        'createAPIClient',
        'hostTransport',
        'APIError',
        'isAPIError',
        'isCoreError',
        'APIClient',
        'HostClient',
        'RawResult',
        'Transport',
        'TransportCall',
        ...namespaces,
        ...namespaces.map((namespace) => `${namespace}Client`),
      ].sort(),
    );
  }, 30000);

  it('keeps the enum values of the namespaces at run time', () => {
    // Only namespaces with enums exist at run time; the others hold types only.
    expect(Object.keys(api).sort()).toEqual([
      'APIError',
      'Agent',
      'Pages',
      'Sites',
      'Skills',
      'createAPIClient',
      'hostTransport',
      'isAPIError',
      'isCoreError',
    ]);
    expect(api.Agent.ConditionOperator.EQUALS).toBe('EQUALS');
    expect(api.Skills.ImageMimeType.IMAGE_PNG).toBe('image/png');
  });
});
