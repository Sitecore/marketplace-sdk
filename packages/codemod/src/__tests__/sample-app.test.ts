import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { transformSourceFiles } from '../v1.js';
import { APP_ROOT, project0x, project1x, typeErrors } from './harness.js';

/**
 * The whole way: an app written for SDK 0.x compiles against 0.x, the codemod runs, and the
 * result compiles against the 1.0 packages of this repository, without a line changed by hand.
 *
 * `fixtures/sample-app/input` uses only client and core APIs; `fixtures/sample-api-app/input`
 * calls Sitecore APIs. To write `expected` again, run the tests with `UPDATE_FIXTURES=1`.
 */
const fixtures = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
const fixture = join(fixtures, 'sample-app');
const unix = (text: string) => text.replace(/\r\n/g, '\n');
const input = unix(readFileSync(join(fixture, 'input', 'main.ts'), 'utf8'));

/** Errors in the app's own file. The SDK sources behind it are not what this test checks. */
const appErrors = (errors: string[]) => errors.filter((error) => error.startsWith('main.ts'));

describe('a 0.x app that uses only client and core', () => {
  const before = project0x({ 'main.ts': input });
  const errorsBefore = appErrors(typeErrors(before));
  const todos = transformSourceFiles(before.getSourceFiles());
  const sourceFile = before.getSourceFileOrThrow(`${APP_ROOT}/main.ts`);
  const output = sourceFile.getFullText();

  if (process.env.UPDATE_FIXTURES) {
    mkdirSync(join(fixture, 'expected'), { recursive: true });
    writeFileSync(join(fixture, 'expected', 'main.ts'), output);
  }

  it('is valid 0.x code to begin with', () => {
    expect(errorsBefore).toEqual([]);
  });

  it('is migrated to what is in `expected`, with one note to read: watch() no longer waits for the first value', () => {
    expect(output).toBe(unix(readFileSync(join(fixture, 'expected', 'main.ts'), 'utf8')));
    expect(todos.get(sourceFile)).toBe(1);
    expect(output.match(/TODO\(v1\).*/g)).toEqual([
      'TODO(v1): watch() returns at once, and the handler gets the current value when the host answers. In 0.x the await waited for that value: code below this line that needs it belongs in the handler.',
    ]);
  });

  it('compiles against the 1.0 client after the codemod', () => {
    expect(appErrors(typeErrors(project1x({ 'main.ts': output })))).toEqual([]);
  });

  it('no longer compiles against the 1.0 client without the codemod', () => {
    // The control for the test above: the check does see the 1.0 types.
    expect(appErrors(typeErrors(project1x({ 'main.ts': input }))).length).toBeGreaterThan(5);
  });
});

/**
 * xmc and ai 0.x are not installed here, so this input is not compiled against 0.x. Its calls
 * follow the 0.x READMEs, and its parameters and types come from the same schemas as those of the
 * API package, so the check against 1.0 checks them too.
 */
describe('a 0.x app that calls Sitecore APIs through xmc and ai', () => {
  const apiFixture = join(fixtures, 'sample-api-app');
  const apiInput = unix(readFileSync(join(apiFixture, 'input', 'main.ts'), 'utf8'));
  const before = project0x({ 'main.ts': apiInput });
  const todos = transformSourceFiles(before.getSourceFiles());
  const sourceFile = before.getSourceFileOrThrow(`${APP_ROOT}/main.ts`);
  const output = sourceFile.getFullText();

  if (process.env.UPDATE_FIXTURES) {
    mkdirSync(join(apiFixture, 'expected'), { recursive: true });
    writeFileSync(join(apiFixture, 'expected', 'main.ts'), output);
  }

  it('is migrated to what is in `expected`, with nothing left to do by hand', () => {
    expect(output).toBe(unix(readFileSync(join(apiFixture, 'expected', 'main.ts'), 'utf8')));
    expect(todos.get(sourceFile)).toBe(0);
  });

  it('compiles against the 1.0 client and API packages after the codemod', () => {
    expect(appErrors(typeErrors(project1x({ 'main.ts': output })))).toEqual([]);
  });

  it('no longer compiles against them without the codemod', () => {
    expect(appErrors(typeErrors(project1x({ 'main.ts': apiInput }))).length).toBeGreaterThan(5);
  });
});
