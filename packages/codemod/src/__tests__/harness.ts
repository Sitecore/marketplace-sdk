import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Project, ts } from 'ts-morph';
import { transformSourceFiles, V1_TRANSFORMS } from '../v1.js';
import type { Transform } from '../transform.js';

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, '..', '..');

/** Where the test files of an app "are": a folder inside this package that is never written to. */
export const APP_ROOT = join(packageRoot, 'virtual-app', 'src').replace(/\\/g, '/');

/** The released 0.x packages, as an app has them installed before it migrates. */
const SDK_0X = {
  '@sitecore-marketplace-sdk/client': [join(packageRoot, 'node_modules', 'client-0.5.1', 'dist', 'index.d.ts')],
  '@sitecore-marketplace-sdk/core': [join(packageRoot, 'node_modules', 'core-0.5.1', 'dist', 'index.d.ts')],
};

/** The 1.0 client and API packages of this repository, from source. */
const SDK_1X = {
  '@sitecore-marketplace-sdk/client': [join(packageRoot, '..', 'client', 'src', 'index.ts')],
  '@sitecore-marketplace-sdk/core': [join(packageRoot, '..', 'core', 'src', 'index.ts')],
  '@sitecore-marketplace-sdk/api': [join(packageRoot, '..', 'api', 'src', 'index.ts')],
  '@sitecore-marketplace-sdk/api/server': [join(packageRoot, '..', 'api', 'src', 'server.ts')],
  '@sitecore-marketplace-sdk/api/*': [join(packageRoot, '..', 'api', 'src', 'clients', '*.ts')],
};

export type Files = Record<string, string>;

function project(files: Files, sdk: Record<string, string[]>, strict = true): Project {
  const created = new Project({
    skipAddingFilesFromTsConfig: true,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.Preserve,
      lib: ['lib.esnext.d.ts', 'lib.dom.d.ts'],
      types: [],
      strict,
      noEmit: true,
      skipLibCheck: true,
      allowImportingTsExtensions: true,
      // JavaScript files of a test are part of the program, as runV1() makes them.
      allowJs: true,
      paths: sdk,
    },
  });
  for (const [name, text] of Object.entries(files)) {
    created.createSourceFile(`${APP_ROOT}/${name}`, text);
  }
  return created;
}

/** A project that sees the 0.x SDK types, as the codemod does in an app that has not upgraded yet. */
export const project0x = (files: Files) => project(files, SDK_0X);

/** A project that sees the 1.0 client and API packages of this repository. */
export const project1x = (files: Files) => project(files, SDK_1X);

/** Runs the codemod over files, in memory. Returns the new text of every file, and the TODO counts. */
export function migrate(files: Files, transforms: Transform[] = V1_TRANSFORMS) {
  const created = project0x(files);
  const todos = transformSourceFiles(created.getSourceFiles(), transforms);
  const output: Files = {};
  const todoCounts: Record<string, number> = {};
  for (const sourceFile of created.getSourceFiles()) {
    const name = sourceFile.getFilePath().slice(APP_ROOT.length + 1);
    output[name] = sourceFile.getFullText();
    todoCounts[name] = todos.get(sourceFile) ?? 0;
  }
  return { output, todos: todoCounts };
}

/** Runs the codemod over one file and returns its new text. */
export function migrateOne(text: string, name = 'app.ts'): string {
  return migrate({ [name]: text }).output[name];
}

/** The TypeScript errors of files, as `file(line): message`. */
export function typeErrors(created: Project): string[] {
  return created.getPreEmitDiagnostics().map((diagnostic) => {
    const file = diagnostic.getSourceFile()?.getBaseName() ?? '';
    const message = diagnostic.getMessageText();
    return `${file}(${diagnostic.getLineNumber() ?? 0}): ${typeof message === 'string' ? message : message.getMessageText()}`;
  });
}

/** The type errors of the app's own files against the 1.0 client and API packages of this repository. */
export function errors1x(files: Files): string[] {
  const names = Object.keys(files);
  return typeErrors(project1x(files)).filter((error) => names.some((name) => error.startsWith(`${name}(`)));
}

/** The syntax errors of a JavaScript file, TypeScript syntax in it among them. */
export function javaScriptErrors(name: string, text: string): string[] {
  const { diagnostics = [] } = ts.transpileModule(text, {
    fileName: name,
    reportDiagnostics: true,
    compilerOptions: { allowJs: true, jsx: ts.JsxEmit.Preserve },
  });
  return diagnostics.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, ' '));
}

/**
 * What Node.js says of a JavaScript module it can't load, such as one that imports a name twice,
 * which TypeScript does not report in JavaScript. Empty when Node.js can parse it.
 */
export function nodeSyntaxErrors(text: string): string[] {
  const folder = mkdtempSync(join(tmpdir(), 'codemod-check-'));
  try {
    const file = join(folder, 'module.mjs');
    writeFileSync(file, text);
    const { status, stderr } = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    return status === 0 ? [] : [/SyntaxError: .*/.exec(stderr)?.[0] ?? stderr];
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** Removes the common indentation of a template literal, and the empty first line. */
export function code(strings: TemplateStringsArray, ...values: unknown[]): string {
  const text = String.raw({ raw: strings }, ...values).replace(/^\n/, '');
  const indents = text
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => /^ */.exec(line)![0].length);
  const common = Math.min(...indents);
  return text
    .split('\n')
    .map((line) => line.slice(common))
    .join('\n')
    .replace(/\s+$/, '\n');
}
