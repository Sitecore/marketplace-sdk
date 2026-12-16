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
  /** How many TODO comments this transform adds to the file. Counted by `apply()`. */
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
   * already there, or above a line of the code around the node, so a second run leaves the file
   * as it is.
   */
  todo(node: Node, message: string): void {
    const line = TODO_PREFIX + message;
    if (this.todoAbove(node, line)) return;
    const lineStart = this.lineStart(this.commentAnchor(node).getStart());
    // Only a statement at the top of the file can still start in text, after a template or JSX
    // that ends on its line: the file is then left as it was.
    this.checkCommentGoesAt(lineStart);
    if (this.todoAboveLine(lineStart, line)) return;
    const lines = this.comments.get(lineStart) ?? [];
    if (lines.includes(line)) return;
    lines.push(line);
    this.comments.set(lineStart, lines);
  }

  /** Writes the recorded edits to the source file. Returns whether its text changed. */
  apply(): boolean {
    const edits = this.edits.filter((edit) => !edit.used);
    // A comment whose line is inside a range that is replaced goes above the line that range
    // starts on, with the comments already there.
    const around = (lineStart: number) =>
      edits.find((edit) => edit.start < lineStart && lineStart < edit.end);
    const comments = new Map<number, string[]>();
    for (const [anchor, lines] of this.comments) {
      let lineStart = anchor;
      for (let range = around(lineStart); range; range = around(lineStart)) {
        lineStart = this.lineStart(range.start);
      }
      if (lineStart !== anchor) this.checkCommentGoesAt(lineStart);
      const merged = comments.get(lineStart) ?? [];
      for (const line of lines) {
        const existing = lineStart !== anchor && this.todoAboveLine(lineStart, line);
        if (!existing && !merged.includes(line)) merged.push(line);
      }
      comments.set(lineStart, merged);
    }
    this.todos = 0;
    for (const [lineStart, lines] of comments) {
      if (lines.length === 0) continue;
      const indentation = this.indentAt(lineStart);
      edits.push({
        start: lineStart,
        end: lineStart,
        text: lines.map((line) => indentation + line + this.eol).join(''),
      });
      this.todos += lines.length;
    }
    if (edits.length === 0) return false;
    edits.sort((a, b) => a.start - b.start || a.end - b.end);
    let result = '';
    let position = 0;
    for (const edit of edits) {
      if (edit.start < position) {
        const line = this.text.slice(0, edit.start).split('\n').length;
        throw new Error(`two of its changes overlap at line ${line}`);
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

  /**
   * Whether `line` is among the TODO lines right above the code that holds `node`: above the
   * line that starts the node, or a node around it up to its statement.
   */
  private todoAbove(node: Node, line: string): boolean {
    const lineStarts = new Set<number>();
    for (let current: Node | undefined = node; current; current = current.getParent()) {
      lineStarts.add(this.lineStart(current.getStart()));
      const parent = current.getParent();
      if (!parent || isStatementHolder(parent)) break;
    }
    return [...lineStarts].some((lineStart) => this.todoAboveLine(lineStart, line));
  }

  /** Whether `line` is among the TODO lines directly above a line. */
  private todoAboveLine(lineStart: number, line: string): boolean {
    let end = lineStart;
    while (end > 0) {
      const start = this.lineStart(end - 1);
      const text = this.text.slice(start, end).trim();
      if (!text.startsWith(TODO_PREFIX)) return false;
      if (text === line) return true;
      end = start;
    }
    return false;
  }

  /** A comment line can't go where it would be part of a string, a template or JSX text. */
  private checkCommentGoesAt(lineStart: number): void {
    if (this.inText(lineStart)) {
      const line = this.text.slice(0, lineStart).split('\n').length;
      throw new Error(`a TODO can't go above line ${line}`);
    }
  }

  /**
   * Whether a line starts inside a string, a template or the children of a JSX element, where a
   * comment line would be text. JSX whitespace is text too, and so is the start of a child element
   * on its own line.
   */
  private inText(lineStart: number): boolean {
    for (let node = this.sourceFile.getDescendantAtPos(lineStart); node; node = node.getParent()) {
      if (Node.isJsxText(node)) return true;
      if (
        Node.isStringLiteral(node) ||
        Node.isNoSubstitutionTemplateLiteral(node) ||
        Node.isTemplateHead(node) ||
        Node.isTemplateMiddle(node) ||
        Node.isTemplateTail(node)
      ) {
        return node.getStart() < lineStart;
      }
      if (Node.isJsxElement(node) || Node.isJsxFragment(node)) {
        const opening = Node.isJsxElement(node)
          ? node.getOpeningElement()
          : node.getOpeningFragment();
        const closing = Node.isJsxElement(node)
          ? node.getClosingElement()
          : node.getClosingFragment();
        if (opening.getEnd() <= lineStart && lineStart <= closing.getStart()) return true;
      }
      // Inside the braces of a JSX expression or the tag of an element is code. A line that starts
      // with the `{` or the `<` is where the element around it says.
      if (
        Node.isJsxExpression(node) ||
        Node.isJsxOpeningElement(node) ||
        Node.isJsxSelfClosingElement(node)
      ) {
        if (node.getStart() < lineStart) return false;
        continue;
      }
      // Code: a comment line is fine here.
      if (Node.isTemplateSpan(node) || Node.isBlock(node) || Node.isSourceFile(node)) return false;
    }
    return false;
  }

  /**
   * The node a comment goes above: the nearest property of an object literal or element of an
   * array that starts its line, or else the enclosing statement. One whose line starts in a
   * string, a template or JSX text is passed over for the next one out.
   */
  private commentAnchor(node: Node): Node {
    const startsItsLine = (candidate: Node) =>
      this.text.slice(this.lineStart(candidate.getStart()), candidate.getStart()).trim() === '';
    const fits = (candidate: Node) => !this.inText(this.lineStart(candidate.getStart()));
    for (let current: Node = node; ; ) {
      const parent = current.getParent();
      if (!parent) return current;
      const isListItem = Node.isObjectLiteralExpression(parent) || Node.isArrayLiteralExpression(parent);
      if (isListItem && startsItsLine(current) && fits(current)) return current;
      if (isStatementHolder(parent) && (fits(current) || Node.isSourceFile(parent))) return current;
      current = parent;
    }
  }
}

/** A node whose children are statements or class members. */
function isStatementHolder(node: Node): boolean {
  return (
    Node.isSourceFile(node) ||
    Node.isBlock(node) ||
    Node.isModuleBlock(node) ||
    Node.isCaseClause(node) ||
    Node.isDefaultClause(node) ||
    Node.isClassDeclaration(node) ||
    Node.isClassExpression(node)
  );
}

/**
 * Whether a string or a template in `node` spans lines. The indentation of those lines is part
 * of its value, so text holding one must not be re-indented.
 */
export function spansLines(node: Node): boolean {
  return [node, ...node.getDescendants()].some(
    (child) =>
      (Node.isNoSubstitutionTemplateLiteral(child) ||
        Node.isTemplateExpression(child) ||
        Node.isStringLiteral(child)) &&
      child.getText().includes('\n'),
  );
}

/** Removes one level of indentation from every line after the first. */
export function dedent(text: string, unit: string): string {
  return text
    .split('\n')
    .map((line, index) => (index > 0 && line.startsWith(unit) ? line.slice(unit.length) : line))
    .join('\n');
}
