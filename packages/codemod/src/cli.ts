#!/usr/bin/env node
import { relative } from 'node:path';
import { runV1 } from './v1.js';

const USAGE = `Usage: npx @sitecore-marketplace-sdk/codemod v1 <paths...> [--dry] [--tsconfig <file>]

Rewrites Marketplace app code from SDK 0.x to 1.0.

  <paths...>         Files or folders to migrate, for example ./src
  --dry              Print what would change and write nothing
  --tsconfig <file>  The app's tsconfig. Found next to the first path when not given.

Run it before you upgrade the SDK packages, and commit your work first.
What it could not rewrite is marked with "// TODO(v1): ..." comments.`;

function main(argv: string[]): number {
  const [migration, ...rest] = argv;
  if (!migration || migration === '--help' || migration === '-h') {
    console.log(USAGE);
    return 0;
  }
  if (migration !== 'v1') {
    console.error(`Unknown migration "${migration}". The only one is "v1".\n\n${USAGE}`);
    return 1;
  }

  const paths: string[] = [];
  let dry = false;
  let tsconfig: string | undefined;
  for (let index = 0; index < rest.length; index++) {
    const argument = rest[index];
    if (argument === '--dry') dry = true;
    else if (argument === '--tsconfig') tsconfig = rest[++index];
    else if (argument === '--help' || argument === '-h') {
      console.log(USAGE);
      return 0;
    } else if (argument.startsWith('--')) {
      console.error(`Unknown option "${argument}".\n\n${USAGE}`);
      return 1;
    } else paths.push(argument);
  }
  if (paths.length === 0) {
    console.error(`No path given.\n\n${USAGE}`);
    return 1;
  }

  const result = runV1({ paths, tsconfig, dry });
  const todos = result.changed.reduce((sum, file) => sum + file.todos, 0);
  console.log(
    result.tsconfig
      ? `Using ${relative(process.cwd(), result.tsconfig)}`
      : 'No tsconfig found: using default compiler options',
  );
  if (!result.sdkTypesFound) {
    console.warn(
      'Warning: the SDK packages are not installed here, so their types were not found. ' +
        'Renames that go by the 0.x types (ctx.resources, ctx.touchpoints, ...) were skipped. ' +
        'Install the app with its 0.x packages and run the codemod again.',
    );
  }
  for (const path of result.skipped) {
    console.warn(
      `Skipped ${relative(process.cwd(), path)}: the codemod reads .ts, .tsx, .mts, .cts, .js, .jsx, .mjs and .cjs files.`,
    );
  }
  for (const file of result.changed) {
    const note = file.todos > 0 ? `  (${file.todos} TODO${file.todos === 1 ? '' : 's'})` : '';
    console.log(`  ${relative(process.cwd(), file.path)}${note}`);
  }
  for (const file of result.notMigrated) {
    console.warn(
      `Not migrated: ${relative(process.cwd(), file.path)} is unchanged (${file.reason}). Migrate it by hand.`,
    );
  }
  console.log(
    `${dry ? 'Would change' : 'Changed'} ${result.changed.length} of ${result.scanned} files; ` +
      `${todos} "// TODO(v1):" comment${todos === 1 ? '' : 's'} ${dry ? 'to add' : 'added'}.`,
  );
  if (todos > 0) console.log('Search the code for "TODO(v1)" and follow each comment.');
  return 0;
}

process.exitCode = main(process.argv.slice(2));
