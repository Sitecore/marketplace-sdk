import type { SourceFile } from 'ts-morph';
import type { FileEdits } from './edits.js';

/**
 * One group of rewrites. `run` reads a file and records its changes in `edits`; it never changes
 * the file itself. The runner applies the edits of a transform to every file before the next
 * transform starts, so each transform sees valid types.
 */
export interface Transform {
  name: string;
  run(sourceFile: SourceFile, edits: FileEdits): void;
}
