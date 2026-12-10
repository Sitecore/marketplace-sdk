import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import type { SourceFile } from 'ts-morph';
import { describe, expect, it } from 'vitest';
import type { Transform } from '../transform.js';
import { runV1, transformSourceFiles, V1_TRANSFORMS } from '../v1.js';
import { APP_ROOT, code, project0x } from './harness.js';

/** A file the api transform rewrites. */
const input = code`
  import type { ClientSDK } from '@sitecore-marketplace-sdk/client';

  export async function load(client: ClientSDK) {
    try {
      const sites = await client.query('xmc.sites.listSites');
      return sites.data?.data;
    } catch {
      return undefined;
    }
  }
`;

/** A rule with a bug: two of its changes to `bad.ts` overlap. */
const overlapping: Transform = {
  name: 'overlapping',
  run(sourceFile, edits) {
    if (sourceFile.getBaseName() !== 'bad.ts') return;
    edits.replace([0, 6], 'one');
    edits.replace([3, 9], 'two');
    edits.todo(sourceFile.getStatements()[0], 'never written');
  },
};

describe('a file that a rule fails on', () => {
  it('is left as it was, with no TODO, and the other files are migrated', () => {
    const project = project0x({ 'bad.ts': input, 'good.ts': input });
    const notMigrated = new Map<SourceFile, string>();
    // After the api transform, which changes both files.
    const transforms = [...V1_TRANSFORMS.slice(0, 3), overlapping, ...V1_TRANSFORMS.slice(3)];
    const todos = transformSourceFiles(project.getSourceFiles(), transforms, notMigrated);

    const bad = project.getSourceFileOrThrow(`${APP_ROOT}/bad.ts`);
    const good = project.getSourceFileOrThrow(`${APP_ROOT}/good.ts`);
    expect(bad.getFullText()).toBe(input);
    expect(good.getFullText()).toContain('createAPIClient(client).sites.listSites()');
    expect(todos.has(bad)).toBe(false);
    expect([...notMigrated].map(([file, reason]) => [file.getBaseName(), reason])).toEqual([
      ['bad.ts', 'overlapping transform failed: two of its changes overlap at line 1'],
    ]);
  });

  it('is out of the run for the other files: a rule that reads it sees it as it was', () => {
    const files = { 'a.ts': input, 'b.ts': input };
    // A rule after the api transform, which changes both files, writes in b.ts what it reads in a.ts.
    const readsA: Transform = {
      name: 'reading',
      run(sourceFile, edits) {
        if (sourceFile.getBaseName() !== 'b.ts') return;
        const a = sourceFile.getProject().getSourceFileOrThrow(`${APP_ROOT}/a.ts`);
        const migrated = a.getFullText().includes('createAPIClient');
        edits.todo(sourceFile.getStatements()[0], `a.ts is ${migrated ? '' : 'not '}migrated`);
      },
    };
    // A rule after it fails on a.ts.
    const failsOnA: Transform = {
      name: 'failing',
      run(sourceFile) {
        if (sourceFile.getBaseName() === 'a.ts') throw new Error('a bug');
      },
    };
    const transforms = [...V1_TRANSFORMS.slice(0, 3), readsA, failsOnA, ...V1_TRANSFORMS.slice(3)];
    const project = project0x(files);
    const a = project.getSourceFileOrThrow(`${APP_ROOT}/a.ts`);
    const b = project.getSourceFileOrThrow(`${APP_ROOT}/b.ts`);
    const notMigrated = new Map<SourceFile, string>();
    const todos = transformSourceFiles(project.getSourceFiles(), transforms, notMigrated);

    expect([...notMigrated].map(([file, reason]) => [file.getBaseName(), reason])).toEqual([
      ['a.ts', 'failing transform failed: a bug'],
    ]);
    expect(a.getFullText()).toBe(input);
    expect(b.getFullText()).toContain('// TODO(v1): a.ts is not migrated\n');
    expect(b.getFullText()).toContain('createAPIClient(client).sites.listSites()');
    expect([...todos].map(([file, count]) => [file.getBaseName(), count])).toEqual([['b.ts', 1]]);

    // A second run changes nothing.
    const once = b.getFullText();
    expect(transformSourceFiles(project.getSourceFiles(), transforms).size).toBe(0);
    expect(a.getFullText()).toBe(input);
    expect(b.getFullText()).toBe(once);
  });

  it('is reported by runV1() as not migrated, with the reason', () => {
    const app = mkdtempSync(join(tmpdir(), 'codemod-runner-'));
    writeFileSync(join(app, 'bad.ts'), input);
    writeFileSync(join(app, 'good.ts'), input);
    V1_TRANSFORMS.push(overlapping);
    try {
      const result = runV1({ paths: [app], dry: true });
      expect(result.changed.map((file) => relative(app, file.path))).toEqual(['good.ts']);
      expect(result.notMigrated.map((file) => [relative(app, file.path), file.reason])).toEqual([
        ['bad.ts', 'overlapping transform failed: two of its changes overlap at line 1'],
      ]);
    } finally {
      V1_TRANSFORMS.pop();
      rmSync(app, { recursive: true, force: true });
    }
  });
});
