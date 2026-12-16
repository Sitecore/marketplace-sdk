import {
  BindingName,
  Block,
  CallExpression,
  IfStatement,
  Node,
  PropertyAccessExpression,
  Statement,
  SyntaxKind,
  VariableDeclaration,
} from 'ts-morph';
import type { FileEdits } from '../edits.js';
import {
  awaited,
  callOf,
  clientCalls,
  dropProperty,
  HOST_MUTATION_KEYS,
  HOST_QUERY_KEYS,
  isApiCall,
  isJavaScript,
  propertyValue,
  type ClientCall,
} from '../sdk.js';
import type { Transform } from '../transform.js';

const GENERIC =
  'query() now returns the data itself and throws a CoreError on failure. Replace .data, .error and .isError on this result: the value is the data, and a failure goes to try/catch.';
const PASSED_ON =
  'This now resolves with the data itself, not with { data, error, isError }, and rejects on failure. Check the code that uses it.';
const UNGUARDED =
  'query() now throws a CoreError when the request fails (0.x resolved with isError). Catch it here or in the caller.';

/** Fields of the 0.x result that have no place in 1.0. */
const LEGACY = ['isLoading', 'isSuccess', 'status', 'refetch', 'unsubscribe'];
/** Every field of the 0.x result. */
const RESULT_FIELDS = ['data', 'error', 'isError', ...LEGACY];

/**
 * `query()` resolves with the data and rejects with a `CoreError`; `mutate()` no longer takes
 * callbacks.
 *
 * A result of a host key is rewritten when every use of it is one this rule understands: only
 * `.data`, or `.data` with an `if (res.isError)` / `if (error)` right after the query. Other
 * code that reads a field of the 0.x result is kept and gets a TODO. Code that reads none is
 * taken for migrated, so a second run changes nothing.
 *
 * A call with an API key (`xmc.*`, `ai.*`) is left to the api transform, which moves it to the API
 * client and rewrites its result.
 */
export const results: Transform = {
  name: 'results',
  run(sourceFile, edits) {
    for (const query of clientCalls(sourceFile, 'query', HOST_QUERY_KEYS)) if (!isApiCall(query)) queryResult(query, edits);
    for (const mutation of clientCalls(sourceFile, 'mutate', HOST_MUTATION_KEYS)) if (!isApiCall(mutation)) mutationCallbacks(mutation, edits);
  },
};

function queryResult({ call, key }: ClientCall, edits: FileEdits): void {
  const options = call.getArguments()[1];
  if (options && Node.isObjectLiteralExpression(options)) {
    // The events transform has dealt with, or flagged, a subscribed query.
    if (options.getProperty('subscribe')) return;
    if (options.getProperty('onSuccess') || options.getProperty('onError')) {
      edits.todo(
        call,
        'query() no longer takes onSuccess or onError. Use the value it returns, and try/catch for a failure.',
      );
      return;
    }
  }

  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();
  if (!consumer) return;

  if (Node.isExpressionStatement(consumer) || Node.isVoidExpression(consumer)) {
    noteIfUnguarded(call, edits);
    return;
  }

  if (key === undefined || !HOST_QUERY_KEYS.includes(key)) {
    edits.todo(call, GENERIC);
    return;
  }

  if (isAwaited && Node.isVariableDeclaration(consumer) && consumer.getInitializer() === value) {
    const name = consumer.getNameNode();
    const done = Node.isIdentifier(name)
      ? identifierResult(consumer, name, value, edits)
      : Node.isObjectBindingPattern(name)
        ? destructuredResult(consumer, name, value, edits)
        : false;
    if (!done) edits.todo(call, GENERIC);
    // With 'caught' the rewrite itself wraps the query in try/catch.
    if (done && done !== 'caught') noteIfUnguarded(call, edits);
    return;
  }

  // (await client.query(key)).data
  if (isAwaited && Node.isPropertyAccessExpression(consumer) && consumer.getExpression() === value) {
    if (consumer.getName() === 'data') {
      dropProperty(edits, consumer, value.getText());
      noteIfUnguarded(call, edits);
    } else if (RESULT_FIELDS.includes(consumer.getName())) {
      edits.todo(call, GENERIC);
    }
    return;
  }

  // const { data } = (await client?.query(key)) ?? {};  is  const data = await client?.query(key);
  if (isAwaited && Node.isParenthesizedExpression(value) && Node.isBinaryExpression(consumer)) {
    const declaration = consumer.getParent();
    const fallback = consumer.getRight();
    const local = Node.isVariableDeclaration(declaration) ? onlyData(declaration.getNameNode()) : undefined;
    if (
      consumer.getOperatorToken().getKind() === SyntaxKind.QuestionQuestionToken &&
      consumer.getLeft() === value &&
      Node.isObjectLiteralExpression(fallback) &&
      fallback.getProperties().length === 0 &&
      Node.isVariableDeclaration(declaration) &&
      declaration.getInitializer() === consumer &&
      !declaration.getTypeNode() &&
      local
    ) {
      edits.replace(declaration.getNameNode(), local);
      edits.replace(consumer, edits.render(value.getExpression()));
      noteIfUnguarded(call, edits);
      return;
    }
  }

  // client.query(key).then((res) => …)
  if (
    !isAwaited &&
    Node.isPropertyAccessExpression(consumer) &&
    consumer.getExpression() === value &&
    consumer.getName() === 'then'
  ) {
    const then = consumer.getParent();
    const callback = Node.isCallExpression(then) ? then.getArguments()[0] : undefined;
    const done = callback ? thenCallback(callback, edits) : false;
    if (!done) edits.todo(call, GENERIC);
    else noteIfUnguarded(call, edits);
    return;
  }

  // `res = await client.query(key)`, the shape the try/catch rewrite writes: taken for migrated.
  if (
    isAwaited &&
    Node.isBinaryExpression(consumer) &&
    consumer.getOperatorToken().getKind() === SyntaxKind.EqualsToken &&
    consumer.getRight() === value &&
    Node.isIdentifier(consumer.getLeft())
  ) {
    noteIfUnguarded(call, edits);
    return;
  }

  // A value that is passed on as it is (an argument, a return value, a property): in 0.x it
  // was the result object, now it is the data, so whoever gets it may read it differently. And
  // whoever awaits a promise that is passed on gets the data now. `(await client.query(key))` in
  // parentheses is what the .data rewrite above leaves: taken for migrated.
  if (!isAwaited || !Node.isParenthesizedExpression(value)) edits.todo(call, PASSED_ON);
  if (isAwaited) noteIfUnguarded(call, edits);
}

/** The local name of `{ data }` or `{ data: name }`, when that is all a pattern takes. */
function onlyData(pattern: BindingName): string | undefined {
  if (!Node.isObjectBindingPattern(pattern)) return undefined;
  const [only, ...rest] = pattern.getElements();
  const local = only?.getNameNode();
  const source = only && (only.getPropertyNameNode() ?? local)?.getText();
  const plain = only && !only.getInitializer() && !only.getDotDotDotToken();
  return rest.length === 0 && plain && source === 'data' && Node.isIdentifier(local) ? local.getText() : undefined;
}

/** How a reference to the result variable uses it. */
function usage(reference: Node): { kind: 'data' | 'error' | 'isError' | 'legacy' | 'other'; access?: PropertyAccessExpression } {
  let holder = reference;
  for (;;) {
    const parent = holder.getParent();
    if (parent && (Node.isNonNullExpression(parent) || Node.isParenthesizedExpression(parent))) holder = parent;
    else break;
  }
  const access = holder.getParent();
  if (!access || !Node.isPropertyAccessExpression(access) || access.getExpression() !== holder) return { kind: 'other' };
  const name = access.getName();
  if (name === 'data' || name === 'error' || name === 'isError') return { kind: name, access };
  return { kind: LEGACY.includes(name) ? 'legacy' : 'other', access };
}

/**
 * The places in the file where a local variable is used. For `const { error } = …` the language
 * service also lists every `.error` property of the same type: those are left out.
 */
export function referencesTo(name: Node): Node[] {
  if (!Node.isIdentifier(name)) return [];
  return name.findReferencesAsNodes().filter((node) => {
    if (node === name || node.getSourceFile() !== name.getSourceFile()) return false;
    const parent = node.getParent();
    if (!parent) return false;
    if (Node.isPropertyAccessExpression(parent)) return parent.getNameNode() !== node;
    if (Node.isBindingElement(parent)) return parent.getPropertyNameNode() !== node;
    if (Node.isPropertyAssignment(parent) || Node.isPropertySignature(parent)) return parent.getNameNode() !== node;
    return true;
  });
}

const isInside = (node: Node, container: Node) =>
  node.getStart() >= container.getStart() && node.getEnd() <= container.getEnd();

/** The `if` right after a declaration, when it has no `else` and no comment in between. */
function ifRightAfter(declaration: VariableDeclaration, edits: FileEdits): { statement: Statement; branch: IfStatement } | undefined {
  const statement = declaration.getFirstAncestorByKind(SyntaxKind.VariableStatement);
  if (!statement || statement.getDeclarations().length !== 1) return undefined;
  const next = statement.getNextSibling();
  if (!next || !Node.isIfStatement(next) || next.getElseStatement()) return undefined;
  const between = edits.sourceFile.getFullText().slice(statement.getEnd(), next.getStart());
  return between.trim() === '' ? { statement, branch: next } : undefined;
}

const unwrapped = (node: Node): Node => (Node.isParenthesizedExpression(node) ? unwrapped(node.getExpression()) : node);

/**
 * What became of a result: `'rewritten'`, `'caught'` when the rewrite is a try/catch, `'kept'`
 * when nothing had to change, or `false` when the uses are not ones this rule understands.
 */
type Outcome = 'rewritten' | 'caught' | 'kept' | false;

/** `const res = await client.query(key)`. */
function identifierResult(declaration: VariableDeclaration, name: Node, value: Node, edits: FileEdits): Outcome {
  const uses = referencesTo(name).map((reference) => ({ reference, ...usage(reference) }));
  // No field of the 0.x result is read: the code already treats the value as the data. A value
  // that is only passed on as a whole (`setState(res)`) is taken for migrated too: it is what the
  // .data rewrite leaves, so a second run could not tell the two apart.
  if (uses.every((use) => use.kind === 'other')) return 'kept';
  if (declaration.getTypeNode()) return false;
  if (uses.some((use) => use.kind === 'other' || use.kind === 'legacy')) return false;
  const data = uses.filter((use) => use.kind === 'data');
  const failures = uses.filter((use) => use.kind === 'error' || use.kind === 'isError');
  const local = name.getText();

  if (failures.length === 0) {
    for (const use of data) dropProperty(edits, use.access!, local);
    return data.length > 0 ? 'rewritten' : 'kept';
  }

  // if (res.isError) { … } right after the query becomes the catch block.
  const shape = ifRightAfter(declaration, edits);
  if (!shape) return false;
  const condition = unwrapped(shape.branch.getExpression());
  if (!failures.some((use) => use.access === condition)) return false;
  if (failures.some((use) => !isInside(use.reference, shape.branch))) return false;
  if (data.some((use) => isInside(use.reference, shape.branch))) return false;

  const body = shape.branch.getThenStatement();
  const errorUses = failures.filter((use) => use.kind === 'error' && isInside(use.reference, body));
  if (failures.some((use) => use.kind === 'isError' && isInside(use.reference, body))) return false;
  const nameTaken = body
    .getDescendantsOfKind(SyntaxKind.Identifier)
    .some((identifier) => identifier.getText() === 'error' && !errorUses.some((use) => use.access!.getNameNode() === identifier));
  const errorName = nameTaken ? 'queryError' : 'error';
  const needsCast = errorUses.some((use) => readsMember(use.access!));

  for (const use of errorUses) edits.replace(use.access!, errorName);
  for (const use of data) dropProperty(edits, use.access!, local);
  edits.replace(
    [shape.statement.getStart(), shape.branch.getEnd()],
    tryCatch({ local, value, body, errorName, needsCast, at: shape.statement }, edits),
  );
  return 'caught';
}

/** `const { data, error } = await client.query(key)`. */
function destructuredResult(declaration: VariableDeclaration, pattern: BindingName, value: Node, edits: FileEdits): Outcome {
  if (!Node.isObjectBindingPattern(pattern)) return false;
  const sources = pattern.getElements().map((element) => (element.getPropertyNameNode() ?? element.getNameNode()).getText());
  // No field of the 0.x result is taken: the code already destructures the data.
  if (!sources.some((source) => RESULT_FIELDS.includes(source))) return 'kept';
  if (declaration.getTypeNode()) return false;
  const locals: Partial<Record<'data' | 'error' | 'isError', Node>> = {};
  for (const element of pattern.getElements()) {
    const source = (element.getPropertyNameNode() ?? element.getNameNode()).getText();
    const target = element.getNameNode();
    if (element.getDotDotDotToken() || element.getInitializer() || !Node.isIdentifier(target)) return false;
    if (source !== 'data' && source !== 'error' && source !== 'isError') return false;
    locals[source] = target;
  }
  const dataName = locals.data?.getText();

  if (!locals.error && !locals.isError) {
    if (!dataName) return 'kept';
    edits.replace(pattern, dataName);
    return 'rewritten';
  }

  const shape = ifRightAfter(declaration, edits);
  if (!shape) return false;
  const condition = unwrapped(shape.branch.getExpression());
  const failureNames = [locals.error?.getText(), locals.isError?.getText()].filter(Boolean);
  if (!Node.isIdentifier(condition) || !failureNames.includes(condition.getText())) return false;

  const body = shape.branch.getThenStatement();
  const errorReferences = locals.error ? referencesTo(locals.error) : [];
  const isErrorReferences = locals.isError ? referencesTo(locals.isError) : [];
  if ([...errorReferences, ...isErrorReferences].some((reference) => !isInside(reference, shape.branch))) return false;
  if (isErrorReferences.some((reference) => isInside(reference, body))) return false;
  if (locals.data && referencesTo(locals.data).some((reference) => isInside(reference, shape.branch))) return false;

  const errorName = locals.error?.getText() ?? 'error';
  const needsCast = errorReferences.some((reference) => {
    const parent = reference.getParent();
    return (
      parent !== undefined &&
      (Node.isPropertyAccessExpression(parent) || Node.isElementAccessExpression(parent)) &&
      parent.getExpression() === reference
    );
  });
  edits.replace(
    [shape.statement.getStart(), shape.branch.getEnd()],
    tryCatch({ local: dataName, value, body, errorName, needsCast, at: shape.statement }, edits),
  );
  return 'caught';
}

/** Whether something is read from the error (`res.error.message`), which needs a typed error. */
function readsMember(access: PropertyAccessExpression): boolean {
  const parent = access.getParent();
  return (
    parent !== undefined &&
    (Node.isPropertyAccessExpression(parent) || Node.isElementAccessExpression(parent)) &&
    parent.getExpression() === access
  );
}

/**
 * ```
 * let res;
 * try {
 *   res = await client.query(key);
 * } catch (error) {
 *   …the body of the if…
 * }
 * ```
 */
function tryCatch(
  parts: { local: string | undefined; value: Node; body: Statement; errorName: string; needsCast: boolean; at: Node },
  edits: FileEdits,
): string {
  const { local, value, body, errorName, needsCast, at } = parts;
  const indent = edits.indentAt(at.getStart());
  const inner = indent + edits.indentUnit;
  // A catch variable is `unknown`. Code that read `error.message` gets the type it had in 0.x.
  // JavaScript has no types, and no cast.
  const withCast = needsCast && !isJavaScript(edits.sourceFile);
  const caught = withCast ? 'caught' : errorName;
  const cast = withCast ? `\n${inner}const ${errorName} = caught as Error;` : '';
  let block: string;
  if (Node.isBlock(body)) {
    block = '{' + cast + edits.renderRange(body.getStart() + 1, body.getEnd());
  } else {
    block = `{${cast}\n${inner}${edits.render(body)}\n${indent}}`;
  }
  const request = edits.render(value);
  const declaration = local ? `let ${local};\n${indent}` : '';
  const assignment = local ? `${local} = ${request}` : request;
  return `${declaration}try {\n${inner}${assignment};\n${indent}} catch (${caught}) ${block}`;
}

/** `.then((res) => res.data)` and `.then(({ data }) => data)`. */
function thenCallback(callback: Node, edits: FileEdits): Outcome {
  if (!Node.isArrowFunction(callback) && !Node.isFunctionExpression(callback)) return false;
  const [parameter] = callback.getParameters();
  if (!parameter) return 'kept';
  const name = parameter.getNameNode();
  if (Node.isIdentifier(name)) {
    const uses = referencesTo(name).map((reference) => usage(reference));
    if (uses.every((use) => use.kind === 'other')) return 'kept';
    if (uses.some((use) => use.kind !== 'data')) return false;
    for (const use of uses) dropProperty(edits, use.access!, name.getText());
    return 'rewritten';
  }
  if (Node.isObjectBindingPattern(name)) {
    const elements = name.getElements();
    const [only] = elements;
    const source = only && (only.getPropertyNameNode() ?? only.getNameNode()).getText();
    const taken = elements.map((element) => (element.getPropertyNameNode() ?? element.getNameNode()).getText());
    if (!taken.some((field) => RESULT_FIELDS.includes(field))) return 'kept';
    if (elements.length !== 1 || source !== 'data' || only.getInitializer() || !Node.isIdentifier(only.getNameNode())) return false;
    edits.replace(name, only.getNameNode().getText());
    return 'rewritten';
  }
  return false;
}

/** Adds a note when nothing catches a rejection of this call inside its function. */
export function noteIfUnguarded(call: CallExpression, edits: FileEdits, message = UNGUARDED): void {
  for (let node: Node | undefined = call; node; node = node.getParent()) {
    const parent = node.getParent();
    if (!parent) break;
    if (Node.isTryStatement(parent) && parent.getTryBlock() === (node as Block) && parent.getCatchClause()) return;
    // someCall().catch(…) further along the chain
    if (Node.isPropertyAccessExpression(parent) && parent.getName() === 'catch') return;
    if (
      Node.isArrowFunction(parent) ||
      Node.isFunctionDeclaration(parent) ||
      Node.isFunctionExpression(parent) ||
      Node.isMethodDeclaration(parent) ||
      Node.isConstructorDeclaration(parent) ||
      Node.isGetAccessorDeclaration(parent) ||
      Node.isSetAccessorDeclaration(parent)
    ) {
      break;
    }
  }
  edits.todo(call, message);
}

/** `client.mutate(key, { params, onSuccess, onError })` */
function mutationCallbacks({ call }: ClientCall, edits: FileEdits): void {
  const options = call.getArguments()[1];
  if (!options || !Node.isObjectLiteralExpression(options)) return;
  const onSuccess = propertyValue(options, 'onSuccess');
  const onError = propertyValue(options, 'onError');
  if (!onSuccess && !onError) return;
  if (onSuccess?.isMethod || onError?.isMethod) {
    edits.todo(
      call,
      'mutate() no longer takes onSuccess or onError. Call them yourself: after the await, and in a catch that rethrows.',
    );
    return;
  }

  const callbacks = [onSuccess?.node, onError?.node].filter((node): node is Node => node !== undefined);
  if (options.getProperties().length === callbacks.length) {
    // Nothing else in the options: the argument goes.
    edits.replace([call.getArguments()[0].getEnd(), options.getEnd()], '');
  } else {
    edits.removeListItems(callbacks);
  }

  // The same behaviour as 0.x: onSuccess gets the data and the data is still returned; onError
  // gets the error and the error is still thrown.
  const indent = edits.indentAt(call.getStart());
  const inner = indent + edits.indentUnit;
  let chain = '';
  if (onSuccess) {
    chain += `.then((data) => {\n${inner}${invoke(onSuccess, 'data', edits)};\n${inner}return data;\n${indent}})`;
  }
  if (onError) {
    chain += `.catch((error) => {\n${inner}${invoke(onError, 'error', edits)};\n${inner}throw error;\n${indent}})`;
  }
  edits.insert(call.getEnd(), chain);
}

/**
 * The call of a 0.x callback, the way 0.x made it (`onSuccess?.(data)`), in code that compiles:
 * a callback that takes no parameter is called without the argument, one whose type allows
 * `undefined` is called with `?.`, and an inline `() => expression` becomes the expression.
 */
function invoke(callback: { node: Node; text: string }, argument: string, edits: FileEdits): string {
  const property = callback.node;
  const expression = Node.isPropertyAssignment(property)
    ? property.getInitializer()
    : Node.isShorthandPropertyAssignment(property)
      ? property.getNameNode()
      : undefined;
  if (!expression) return callOf(callback.text, argument);

  if (Node.isArrowFunction(expression) || Node.isFunctionExpression(expression)) {
    if (expression.getParameters().length > 0) return callOf(callback.text, argument);
    const body = expression.getBody();
    if (Node.isArrowFunction(expression) && !expression.isAsync() && body && !Node.isBlock(body)) return edits.render(body);
    return `(${callback.text})()`;
  }

  const type = expression.getType();
  if (type.isAny()) return callOf(callback.text, argument);
  const symbol = Node.isShorthandPropertyAssignment(property) ? property.getValueSymbol() : expression.getSymbol();
  const optional = type.isNullable() || type.getUnionTypes().some((part) => part.isUndefined()) || symbol?.isOptional() === true;
  const signatures = type.getNonNullableType().getCallSignatures();
  const takesNone = signatures.length > 0 && signatures.every((signature) => signature.getParameters().length === 0);
  const target = /^[\w$.]+$/.test(callback.text) ? callback.text : `(${callback.text})`;
  return `${target}${optional ? '?.' : ''}(${takesNone ? '' : argument})`;
}
