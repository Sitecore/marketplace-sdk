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
  /**
   * Files and folders to migrate. Folders are searched for `.ts`, `.tsx`, `.mts`, `.cts`, `.js`,
   * `.jsx`, `.mjs` and `.cjs` files, outside `node_modules` and folders whose name starts with a
   * dot. JavaScript in `dist`, `build`, `out`, `coverage` and `public`, and `*.min.js`, is build
   * output or copied as it is, and is skipped.
   */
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
  /** Files given by their path that the codemod can't read: neither TypeScript nor JavaScript. */
  skipped: string[];
  /** Files a rule failed on. The run leaves each as it was: migrate it by hand. */
  notMigrated: NotMigrated[];
}

export interface NotMigrated {
  /** Absolute path of the file */
  path: string;
  /** What failed */
  reason: string;
}

/** The extensions of the files the codemod reads. */
const TS_EXTENSIONS = ['ts', 'tsx', 'mts', 'cts'];
const JS_EXTENSIONS = ['js', 'jsx', 'mjs', 'cjs'];
const extensionOf = (path: string) => /\.([^./\\]+)$/.exec(path)?.[1].toLowerCase() ?? '';

/** Text that only files with something to migrate contain. Saves type-checking the rest. */
const CANDIDATE =
  /marketplace-sdk|\.(query|mutate|subscribe|emitRouteEvent)\s*\(|sitecore_marketplace__clientSdk|\b(resources|touchpoints|touchpointId|MarketplaceAppTenantId|icon|EDGE_PLATFORM_PROXY_URL)\b|\.(agent|authoring|contentTransfer|live|pages|preview|search|sites|skills)\s*\.\s*\w+\s*\(/;

/**
 * Runs the transforms over files that are already in a ts-morph project and changes them in
 * memory. Returns the number of TODO comments added per changed file.
 *
 * A file that a transform fails on is left as it was. The rules of other files can go by code in
 * it, so every file is put back as it was and the run starts again without that file, until no
 * other file fails. `notMigrated` gets each of those files, with what failed.
 */
export function transformSourceFiles(
  sourceFiles: SourceFile[],
  transforms: Transform[] = V1_TRANSFORMS,
  notMigrated = new Map<SourceFile, string>(),
): Map<SourceFile, number> {
  const candidates = sourceFiles.filter((sourceFile) => CANDIDATE.test(sourceFile.getFullText()));
  const original = new Map(candidates.map((sourceFile) => [sourceFile, sourceFile.getFullText()]));
  const failures = new Set<SourceFile>();
  for (;;) {
    const todos = new Map<SourceFile, number>();
    const known = failures.size;
    const failed = (sourceFile: SourceFile, transform: Transform, error: unknown) => {
      notMigrated.set(sourceFile, `${transform.name} transform failed: ${error instanceof Error ? error.message : String(error)}`);
      failures.add(sourceFile);
    };
    for (const transform of transforms) {
      // Every file is read before any file is changed, so the types stay valid for the whole pass.
      const pending = candidates
        .filter((sourceFile) => !failures.has(sourceFile))
        .map((sourceFile) => {
          const edits = new FileEdits(sourceFile);
          try {
            transform.run(sourceFile, edits);
          } catch (error) {
            failed(sourceFile, transform, error);
          }
          return edits;
        });
      for (const edits of pending) {
        if (failures.has(edits.sourceFile)) continue;
        try {
          if (edits.apply()) {
            todos.set(edits.sourceFile, (todos.get(edits.sourceFile) ?? 0) + edits.todos);
          }
        } catch (error) {
          failed(edits.sourceFile, transform, error);
        }
      }
      if (failures.size > known) break;
    }
    if (failures.size === known) return todos;
    for (const [sourceFile, text] of original) {
      if (sourceFile.getFullText() !== text) sourceFile.replaceWithText(text);
    }
  }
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

  const skipped: string[] = [];
  for (const path of paths) {
    if (existsSync(path) && statSync(path).isDirectory()) {
      const folder = path.replace(/\\/g, '/');
      project.addSourceFilesAtPaths([
        `${folder}/**/*.{${TS_EXTENSIONS.join(',')}}`,
        `!${folder}/**/*.d.ts`,
        `!${folder}/**/node_modules/**`,
      ]);
      project.addSourceFilesAtPaths([
        `${folder}/**/*.{${JS_EXTENSIONS.join(',')}}`,
        `!${folder}/**/*.min.js`,
        `!${folder}/**/{node_modules,dist,build,out,coverage,public}/**`,
      ]);
    } else if (existsSync(path) && ![...TS_EXTENSIONS, ...JS_EXTENSIONS].includes(extensionOf(path))) {
      skipped.push(path);
    } else {
      project.addSourceFileAtPath(path);
    }
  }

  // The language service leaves JavaScript out of the program unless allowJs is on, and the
  // transforms need it to find references.
  const hasJavaScript = project.getSourceFiles().some((sourceFile) => JS_EXTENSIONS.includes(extensionOf(sourceFile.getFilePath())));
  if (hasJavaScript && !project.getCompilerOptions().allowJs) project.compilerOptions.set({ allowJs: true });

  const sourceFiles = project.getSourceFiles();
  const sdkImports = sourceFiles.flatMap((sourceFile) =>
    sourceFile.getImportDeclarations().filter((declaration) => SDK_PACKAGES.includes(declaration.getModuleSpecifierValue())),
  );
  const sdkTypesFound = sdkImports.length === 0 || sdkImports.some((declaration) => declaration.getModuleSpecifierSourceFile());
  const original = new Map(sourceFiles.map((sourceFile) => [sourceFile, sourceFile.getFullText()]));
  const failures = new Map<SourceFile, string>();
  const todos = transformSourceFiles(sourceFiles, V1_TRANSFORMS, failures);

  const changed: FileResult[] = [];
  for (const sourceFile of sourceFiles) {
    const text = sourceFile.getFullText();
    if (text === original.get(sourceFile)) continue;
    changed.push({ path: sourceFile.getFilePath(), todos: todos.get(sourceFile) ?? 0, text });
  }
  const notMigrated = [...failures].map(([sourceFile, reason]) => ({ path: sourceFile.getFilePath(), reason }));
  if (!options.dry) project.saveSync();
  return { changed, scanned: sourceFiles.length, tsconfig, sdkTypesFound, skipped, notMigrated };
}
