import { existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { Project, ts, type SourceFile } from 'ts-morph';
import { FileEdits } from './edits.js';
import { SDK_PACKAGES } from './sdk.js';
import type { Transform } from './transform.js';
import { api } from './transforms/api.js';
import { coreRenames } from './transforms/core-renames.js';
import { events } from './transforms/events.js';
import { flags } from './transforms/flags.js';
import { results } from './transforms/results.js';
import { routes } from './transforms/routes.js';
import { typeRenames } from './transforms/type-renames.js';

/**
 * The transforms of the 0.x → 1.0 migration, in the order they run. The field renames come
 * first: they read the 0.x types, which the later rewrites no longer match. The API calls move
 * to the API client next; the transforms after it leave calls with an API key alone.
 */
export const V1_TRANSFORMS: Transform[] = [coreRenames, typeRenames, api, events, results, routes, flags];

export interface RunOptions {
  /** Files and folders to migrate. Folders are searched for `.ts`, `.tsx`, `.mts` and `.cts` files. */
  paths: string[];
  /** The tsconfig that says how the app resolves its imports. Found next to the paths when not given. */
  tsconfig?: string;
  /** Report what would change, and write nothing. */
  dry?: boolean;
}

export interface FileResult {
  /** Absolute path of the file */
  path: string;
  /** How many `// TODO(v1):` comments the run added */
  todos: number;
  /** The file's new text */
  text: string;
}

export interface RunResult {
  /** The files the run changed, or would change with `dry`. */
  changed: FileResult[];
  /** How many files were looked at */
  scanned: number;
  /** The tsconfig the run used, if it found one */
  tsconfig: string | undefined;
  /**
   * `false` when the code imports the SDK but its types were not found, which means the packages
   * are not installed where the codemod ran. The renames that go by the 0.x types were skipped.
   */
  sdkTypesFound: boolean;
}

/** Text that only files with something to migrate contain. Saves type-checking the rest. */
const CANDIDATE =
  /marketplace-sdk|\.(query|mutate|subscribe|emitRouteEvent)\s*\(|sitecore_marketplace__clientSdk|\b(resources|touchpoints|touchpointId|MarketplaceAppTenantId|icon|EDGE_PLATFORM_PROXY_URL)\b|\.(agent|authoring|contentTransfer|live|pages|preview|search|sites|skills)\s*\.\s*\w+\s*\(/;

/**
 * Runs the transforms over files that are already in a ts-morph project and changes them in
 * memory. Returns the number of TODO comments added per changed file.
 */
export function transformSourceFiles(
  sourceFiles: SourceFile[],
  transforms: Transform[] = V1_TRANSFORMS,
): Map<SourceFile, number> {
  const todos = new Map<SourceFile, number>();
  const candidates = sourceFiles.filter((sourceFile) => CANDIDATE.test(sourceFile.getFullText()));
  for (const transform of transforms) {
    // Every file is read before any file is changed, so the types stay valid for the whole pass.
    const pending = candidates.map((sourceFile) => {
      const edits = new FileEdits(sourceFile);
      transform.run(sourceFile, edits);
      return edits;
    });
    for (const edits of pending) {
      if (edits.apply()) {
        todos.set(edits.sourceFile, (todos.get(edits.sourceFile) ?? 0) + edits.todos);
      }
    }
  }
  return todos;
}

/** The tsconfig of the app a path belongs to. A Vite app keeps its settings in tsconfig.app.json. */
function findTsconfig(start: string): string | undefined {
  let folder = existsSync(start) && statSync(start).isDirectory() ? start : dirname(start);
  for (;;) {
    for (const name of ['tsconfig.app.json', 'tsconfig.json']) {
      const candidate = join(folder, name);
      if (existsSync(candidate)) return candidate;
    }
    const parent = dirname(folder);
    if (parent === folder) return undefined;
    folder = parent;
  }
}

/**
 * Migrates app code from Marketplace SDK 0.x to 1.0.
 *
 * Run it while the 0.x packages are still installed: the renames of removed context fields go by
 * the 0.x types.
 */
export function runV1(options: RunOptions): RunResult {
  const paths = options.paths.map((path) => resolve(path));
  const tsconfig = options.tsconfig ? resolve(options.tsconfig) : paths[0] ? findTsconfig(paths[0]) : undefined;
  const project = new Project({
    ...(tsconfig ? { tsConfigFilePath: tsconfig } : {}),
    skipAddingFilesFromTsConfig: true,
    compilerOptions: {
      ...(tsconfig
        ? {}
        : {
            target: ts.ScriptTarget.ESNext,
            module: ts.ModuleKind.ESNext,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            jsx: ts.JsxEmit.Preserve,
            strict: true,
          }),
      noEmit: true,
      skipLibCheck: true,
    },
  });

  for (const path of paths) {
    if (existsSync(path) && statSync(path).isDirectory()) {
      const folder = path.replace(/\\/g, '/');
      project.addSourceFilesAtPaths([
        `${folder}/**/*.{ts,tsx,mts,cts}`,
        `!${folder}/**/*.d.ts`,
        `!${folder}/**/node_modules/**`,
      ]);
    } else {
      project.addSourceFileAtPath(path);
    }
  }

  const sourceFiles = project.getSourceFiles();
  const sdkImports = sourceFiles.flatMap((sourceFile) =>
    sourceFile.getImportDeclarations().filter((declaration) => SDK_PACKAGES.includes(declaration.getModuleSpecifierValue())),
  );
  const sdkTypesFound = sdkImports.length === 0 || sdkImports.some((declaration) => declaration.getModuleSpecifierSourceFile());
  const original = new Map(sourceFiles.map((sourceFile) => [sourceFile, sourceFile.getFullText()]));
  const todos = transformSourceFiles(sourceFiles);

  const changed: FileResult[] = [];
  for (const sourceFile of sourceFiles) {
    const text = sourceFile.getFullText();
    if (text === original.get(sourceFile)) continue;
    changed.push({ path: sourceFile.getFilePath(), todos: todos.get(sourceFile) ?? 0, text });
  }
  if (!options.dry) project.saveSync();
  return { changed, scanned: sourceFiles.length, tsconfig, sdkTypesFound };
}
