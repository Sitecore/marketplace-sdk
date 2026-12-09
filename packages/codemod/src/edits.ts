import { Node, SourceFile } from 'ts-morph';

/** The marker of every comment the codemod writes. */
export const TODO_PREFIX = '// TODO(v1): ';

interface Edit {
  start: number;
  end: number;
  text: string;
  /** Set when the edit became part of a larger edit through `render()`. */
  used?: boolean;
}

/**
 * The changes one transform makes to one file.
 *
 * A transform reads the tree and records text edits; nothing changes until `apply()`. Recording
 * instead of changing keeps every node and every type valid while the transform runs.
 */
export class FileEdits {
  private readonly text: string;
  private readonly eol: string;
  private readonly edits: Edit[] = [];
  /** Comment lines to add, by the position of the line they go above. */
  private readonly comments = new Map<number, string[]>();
  /** How many TODO comments this transform adds to the file. */
  todos = 0;

  constructor(readonly sourceFile: SourceFile) {
    this.text = sourceFile.getFullText();
    this.eol = this.text.includes('\r\n') ? '\r\n' : '\n';
  }

  /** One level of indentation in this file: a tab, or two or four spaces. */
  get indentUnit(): string {
    if (/\n\t+\S/.test(this.text)) return '\t';
    return /\n {2}\S/.test(this.text) || !/\n {4}\S/.test(this.text) ? '  ' : '    ';
  }

  /** The whitespace the line of `position` starts with. */
  indentAt(position: number): string {
    const lineStart = this.lineStart(position);
    return /^[ \t]*/.exec(this.text.slice(lineStart))![0];
  }

  /** Replaces a node, or a range of the file, with new text. Use `\n` for a new line. */
  replace(target: Node | [start: number, end: number], text: string): void {
    const [start, end] = Array.isArray(target) ? target : [target.getStart(), target.getEnd()];
    this.edits.push({ start, end, text: this.withEol(text) });
  }

  /** Adds text at a position. */
  insert(position: number, text: string): void {
    this.edits.push({ start: position, end: position, text: this.withEol(text) });
  }

  /**
   * The text of a node with the edits recorded inside it applied. Those edits are then part of
   * the caller's own edit: use this to move or wrap code that other rules of the same transform
   * also change.
   */
  render(node: Node): string {
    return this.renderRange(node.getStart(), node.getEnd());
  }

  renderRange(start: number, end: number): string {
    const inside = this.edits
      .filter((edit) => !edit.used && edit.start >= start && edit.end <= end)
      .sort((a, b) => a.start - b.start || a.end - b.end);
    let result = '';
    let position = start;
    for (const edit of inside) {
      if (edit.start < position) continue;
      result += this.text.slice(position, edit.start) + edit.text;
      position = edit.end;
      edit.used = true;
    }
    return result + this.text.slice(position, end);
  }

  /**
   * Removes properties of an object literal, or elements of a destructuring pattern, with their
   * commas, and their whole lines when nothing else is on them.
   */
  removeListItems(items: Node[]): void {
    if (items.length === 0) return;
    const siblings = items[0].getParentOrThrow().forEachChildAsArray();
    const ranges: Array<[number, number]> = [];
    for (const item of items) {
      let start = item.getStart();
      let end = item.getEnd();
      const comma = /^[ \t]*,/.exec(this.text.slice(end));
      if (comma) {
        end += comma[0].length;
        const lineStart = this.lineStart(start);
        const restOfLine = /^[ \t]*(\r?\n|$)/.exec(this.text.slice(end));
        if (this.text.slice(lineStart, start).trim() === '' && restOfLine) {
          start = lineStart;
          end += restOfLine[0].length;
        } else {
          end += /^[ \t]*/.exec(this.text.slice(end))![0].length;
        }
      } else {
        // The last item: the comma before it goes too, back to the last item that stays.
        const kept = siblings.slice(0, siblings.indexOf(item)).filter((sibling) => !items.includes(sibling));
        if (kept.length > 0) start = kept[kept.length - 1].getEnd();
      }
      ranges.push([start, end]);
    }
    ranges.sort((a, b) => a[0] - b[0]);
    const merged: Array<[number, number]> = [];
    for (const range of ranges) {
      const last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push([...range]);
    }
    for (const [start, end] of merged) this.edits.push({ start, end, text: '' });
  }

  removeListItem(item: Node): void {
    this.removeListItems([item]);
  }

  /**
   * Adds `// TODO(v1): <message>` above the statement that holds `node`, or above the node's own
   * line when it is a property that starts its line. Adds nothing when the same comment is
   * already there, so a second run leaves the file as it is.
   */
  todo(node: Node, message: string): void {
    const anchor = this.commentAnchor(node);
    const lineStart = this.lineStart(anchor.getStart());
    const line = TODO_PREFIX + message;
    if (this.commentsAbove(lineStart).includes(line)) return;
    const lines = this.comments.get(lineStart) ?? [];
    if (lines.includes(line)) return;
    lines.push(line);
    this.comments.set(lineStart, lines);
    this.todos++;
  }

  /** Writes the recorded edits to the source file. Returns whether its text changed. */
  apply(): boolean {
    const edits = this.edits.filter((edit) => !edit.used);
    for (const [lineStart, lines] of this.comments) {
      const indentation = this.indentAt(lineStart);
      edits.push({
        start: lineStart,
        end: lineStart,
        text: lines.map((line) => indentation + line + this.eol).join(''),
      });
    }
    if (edits.length === 0) return false;
    edits.sort((a, b) => a.start - b.start || a.end - b.end);
    let result = '';
    let position = 0;
    for (const edit of edits) {
      if (edit.start < position) {
        throw new Error(
          `Overlapping edits in ${this.sourceFile.getFilePath()} at ${edit.start}: "${edit.text.slice(0, 40)}"`,
        );
      }
      result += this.text.slice(position, edit.start) + edit.text;
      position = edit.end;
    }
    result += this.text.slice(position);
    if (result === this.text) return false;
    this.sourceFile.replaceWithText(result);
    return true;
  }

  private withEol(text: string): string {
    return text.replace(/\r?\n/g, this.eol);
  }

  private lineStart(position: number): number {
    return this.text.lastIndexOf('\n', position - 1) + 1;
  }

  /** The TODO lines directly above a line. */
  private commentsAbove(lineStart: number): string[] {
    const found: string[] = [];
    let end = lineStart;
    while (end > 0) {
      const start = this.lineStart(end - 1);
      const line = this.text.slice(start, end).trim();
      if (!line.startsWith(TODO_PREFIX)) break;
      found.push(line);
      end = start;
    }
    return found;
  }

  /**
   * The node a comment goes above: the nearest property of an object literal or element of an
   * array that starts its line, or else the enclosing statement.
   */
  private commentAnchor(node: Node): Node {
    const startsItsLine = (candidate: Node) =>
      this.text.slice(this.lineStart(candidate.getStart()), candidate.getStart()).trim() === '';
    for (let current: Node = node; ; ) {
      const parent = current.getParent();
      if (!parent) return current;
      const isListItem = Node.isObjectLiteralExpression(parent) || Node.isArrayLiteralExpression(parent);
      if (isListItem && startsItsLine(current)) return current;
      if (
        Node.isSourceFile(parent) ||
        Node.isBlock(parent) ||
        Node.isModuleBlock(parent) ||
        Node.isCaseClause(parent) ||
        Node.isDefaultClause(parent) ||
        Node.isClassDeclaration(parent) ||
        Node.isClassExpression(parent)
      ) {
        return current;
      }
      current = parent;
    }
  }
}

/** Removes one level of indentation from every line after the first. */
export function dedent(text: string, unit: string): string {
  return text
    .split('\n')
    .map((line, index) => (index > 0 && line.startsWith(unit) ? line.slice(unit.length) : line))
    .join('\n');
}
