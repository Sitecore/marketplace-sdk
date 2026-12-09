import { CallExpression, Node, ObjectLiteralExpression, SyntaxKind } from 'ts-morph';
import { dedent, FileEdits, spansLines } from '../edits.js';
import {
  awaited,
  callOf,
  clientCalls,
  dropProperty,
  HOST_EVENT_KEYS,
  HOST_QUERY_KEYS,
  isApiCall,
  isSdkImport,
  propertyValue,
  type ClientCall,
} from '../sdk.js';
import type { Transform } from '../transform.js';

const WATCH_HINT =
  "client.watch('pages.context', handler) gives the current value and then every update, and returns the function that stops it.";
const AWAITED_WATCH =
  'watch() returns at once, and the handler gets the current value when the host answers. In 0.x the await waited for that value: code below this line that needs it belongs in the handler.';

/** An object literal's property names, or `undefined` when it has a spread or a computed name. */
function propertyNames(object: ObjectLiteralExpression): string[] | undefined {
  const names: string[] = [];
  for (const property of object.getProperties()) {
    if (
      !Node.isPropertyAssignment(property) &&
      !Node.isShorthandPropertyAssignment(property) &&
      !Node.isMethodDeclaration(property)
    ) {
      return undefined;
    }
    const nameNode = property.getNameNode();
    if (Node.isComputedPropertyName(nameNode)) return undefined;
    names.push(property.getName());
  }
  return names;
}

/**
 * A handler moved out of an options object, one level of indentation less, unless a string or a
 * template in it spans lines: re-indenting would change its value.
 */
const moved = ({ node, text }: { node: Node; text: string }, edits: FileEdits) =>
  spansLines(node) ? text : dedent(text, edits.indentUnit);

/**
 * The three 0.x ways to hear from the host become `on()` and `watch()`:
 * `query(key, { subscribe: true })`, `subscribe()` and the `events` option of `ClientSDK.init()`.
 */
export const events: Transform = {
  name: 'events',
  run(sourceFile, edits) {
    for (const query of clientCalls(sourceFile, 'query', HOST_QUERY_KEYS)) if (!isApiCall(query)) subscribedQuery(query, edits);
    for (const call of clientCalls(sourceFile, 'subscribe', HOST_EVENT_KEYS)) subscribeCall(call, edits);
    for (const call of sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)) initEvents(call, edits);
  },
};

/** `client.query(key, { subscribe: true, onSuccess, onError })` */
function subscribedQuery({ call, callee, key }: ClientCall, edits: FileEdits): void {
  const options = call.getArguments()[1];
  if (!options || !Node.isObjectLiteralExpression(options)) return;
  const subscribe = options.getProperty('subscribe');
  if (!subscribe) return;
  const names = propertyNames(options);
  const isTrue = Node.isPropertyAssignment(subscribe) && subscribe.getInitializerOrThrow().getText() === 'true';
  const isFalse = Node.isPropertyAssignment(subscribe) && subscribe.getInitializerOrThrow().getText() === 'false';

  if (isFalse) {
    edits.removeListItem(subscribe);
    return;
  }
  if (!names || !isTrue) {
    edits.todo(call, `query() no longer takes subscribe. ${WATCH_HINT}`);
    return;
  }

  const hasCallbacks = names.includes('onSuccess') || names.includes('onError');

  if (key !== 'pages.context') {
    // Only pages.context is both answered and sent as an event. For every other key the
    // subscription never delivered an update.
    const why =
      key === 'host.state'
        ? 'host.state can\'t be watched: no host sends updates for it.'
        : 'Only pages.context can be watched: no host sends updates for this key.';
    if (hasCallbacks) {
      edits.todo(call, `${why} Remove subscribe, onSuccess and onError, and use the value query() returns.`);
    } else if (names.length === 1) {
      edits.replace([call.getArguments()[0].getEnd(), options.getEnd()], '');
    } else {
      edits.removeListItem(subscribe);
    }
    return;
  }

  const onSuccess = propertyValue(options, 'onSuccess');
  const onError = propertyValue(options, 'onError');
  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();
  const extra = names.filter((name) => !['subscribe', 'onSuccess', 'onError'].includes(name));

  const giveUp = (reason: string) => edits.todo(call, `${reason} ${WATCH_HINT}`);
  if (extra.length > 0) return giveUp(`watch() takes no ${extra.join(' or ')}.`);
  if (onSuccess?.isMethod || onError?.isMethod) return giveUp('Pass the handlers to watch() as functions.');

  // Where the result goes decides whether the call can become watch(): watch() returns the
  // stop function, not a result object.
  let resultEdits: Array<() => void> = [];
  if (consumer && Node.isVariableDeclaration(consumer) && consumer.getInitializer() === value) {
    const name = consumer.getNameNode();
    if (Node.isIdentifier(name)) {
      for (const reference of name.findReferencesAsNodes()) {
        if (reference === name) continue;
        const access = reference.getParent();
        if (Node.isPropertyAccessExpression(access) && access.getExpression() === reference && access.getName() === 'unsubscribe') {
          resultEdits.push(() => dropProperty(edits, access, reference.getText()));
        } else {
          return giveUp('The result of this query is used for more than unsubscribe.');
        }
      }
    } else if (Node.isObjectBindingPattern(name)) {
      const elements = name.getElements();
      const only = elements.length === 1 ? elements[0] : undefined;
      const source = only && (only.getPropertyNameNode() ?? only.getNameNode()).getText();
      if (!only || source !== 'unsubscribe' || only.getInitializer() || only.getDotDotDotToken()) {
        return giveUp('The result of this query is used for more than unsubscribe.');
      }
      resultEdits = [() => edits.replace(name, only.getNameNode().getText())];
    } else {
      return giveUp('The result of this query is destructured.');
    }
    if (consumer.getTypeNode()) return giveUp('The result of this query has a type annotation.');
  } else if (!consumer || !Node.isExpressionStatement(consumer)) {
    return giveUp('The result of this query is passed on.');
  }

  resultEdits.forEach((apply) => apply());
  const handler = onSuccess ? moved(onSuccess, edits) : '() => {}';
  const watchOptions = onError ? `, { onError: ${moved(onError, edits)} }` : '';
  const receiver = edits.sourceFile.getFullText().slice(callee.getStart(), callee.getNameNode().getStart());
  const watch = `${receiver}watch('pages.context', ${handler}${watchOptions})`;
  // watch() is synchronous: the await goes, and with it the wait for the first value.
  edits.replace(isAwaited ? value : call, watch);
  if (isAwaited) edits.todo(call, AWAITED_WATCH);
}

/** `client.subscribe(event, { onData, onError })` */
function subscribeCall({ call, callee }: ClientCall, edits: FileEdits): void {
  const options = call.getArguments()[1];
  const onData = propertyValue(options, 'onData');
  if (!options || !Node.isObjectLiteralExpression(options) || !onData || onData.isMethod) {
    edits.todo(call, 'subscribe() is removed. Use client.on(event, handler): it returns the function that removes the handler.');
    return;
  }
  if (options.getProperty('onError')) {
    edits.todo(
      call,
      'on() has no onError. In 0.x it only received errors thrown by your own handler: catch those inside the handler.',
    );
  }
  edits.replace(callee.getNameNode(), 'on');
  edits.replace(options, moved(onData, edits));
}

/** `ClientSDK.init({ events: { onPageContextUpdate, onRouteUpdate } })` */
function initEvents(call: CallExpression, edits: FileEdits): void {
  const callee = call.getExpression();
  if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== 'init') return;
  const target = callee.getExpression();
  if (!isSdkImport(target, 'ClientSDK') && target.getText() !== 'ClientSDK') return;

  const hint =
    "init() no longer takes events. After init, use client.on('pages.context', handler) for onPageContextUpdate (client.watch() to also get the current value) and client.on('host.route', ({ route }) => …) for onRouteUpdate.";
  const argument = call.getArguments()[0];
  if (!argument) return;

  if (!Node.isObjectLiteralExpression(argument)) {
    // init(config): look for `events` where the config object is written.
    if (!Node.isIdentifier(argument)) return;
    for (const definition of argument.getDefinitionNodes()) {
      const initializer = Node.isVariableDeclaration(definition) ? definition.getInitializer() : undefined;
      if (!initializer || !Node.isObjectLiteralExpression(initializer)) continue;
      const eventsProperty = initializer.getProperty('events');
      if (eventsProperty && definition.getSourceFile() === edits.sourceFile) edits.todo(eventsProperty, hint);
      else if (eventsProperty) edits.todo(call, hint);
    }
    return;
  }

  const eventsProperty = argument.getProperty('events');
  if (!eventsProperty) return;
  const handlers = Node.isPropertyAssignment(eventsProperty) ? eventsProperty.getInitializerOrThrow() : undefined;
  const names = handlers && Node.isObjectLiteralExpression(handlers) ? propertyNames(handlers) : undefined;
  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();

  // The listeners are added to the client init() resolves with, so it must land in a variable.
  let clientName: string | undefined;
  let statement: Node | undefined;
  if (isAwaited && consumer && Node.isVariableDeclaration(consumer) && Node.isIdentifier(consumer.getNameNode())) {
    clientName = consumer.getName();
    statement = consumer.getFirstAncestorByKind(SyntaxKind.VariableStatement);
  } else if (
    isAwaited &&
    consumer &&
    Node.isBinaryExpression(consumer) &&
    consumer.getOperatorToken().getKind() === SyntaxKind.EqualsToken &&
    consumer.getRight() === value &&
    Node.isIdentifier(consumer.getLeft()) &&
    Node.isExpressionStatement(consumer.getParent())
  ) {
    clientName = consumer.getLeft().getText();
    statement = consumer.getParent();
  }

  const known = ['onPageContextUpdate', 'onRouteUpdate'];
  if (!names || !clientName || !statement || names.some((name) => !known.includes(name))) {
    edits.todo(eventsProperty, hint);
    return;
  }

  const onPageContext = propertyValue(handlers, 'onPageContextUpdate');
  const onRoute = propertyValue(handlers, 'onRouteUpdate');
  if (onPageContext?.isMethod || onRoute?.isMethod) {
    edits.todo(eventsProperty, hint);
    return;
  }

  const indent = edits.indentAt(statement.getStart());
  const unit = edits.indentUnit;
  // The handlers move from two levels inside the options to the statement's own level.
  // A string or a template that spans lines keeps its text: its indentation is part of its value.
  const lifted = ({ node, text }: { node: Node; text: string }) =>
    spansLines(node) ? text : dedent(dedent(text, unit), unit);
  const lines: string[] = [];
  // on(), not watch(): onPageContextUpdate got the updates only, as on() does.
  if (onPageContext) lines.push(`${indent}${clientName}.on('pages.context', ${lifted(onPageContext)});`);
  if (onRoute) lines.push(`${indent}${clientName}.on('host.route', ${routeHandler(onRoute.node, lifted(onRoute))});`);

  edits.removeListItem(eventsProperty);
  if (lines.length > 0) edits.insert(statement.getEnd(), '\n' + lines.join('\n'));
}

/**
 * The 0.x route handler took the route as a string; the `host.route` event carries `{ route }`.
 * `(route) => navigate(route)` becomes `({ route }) => navigate(route)`.
 */
function routeHandler(property: Node, text: string): string {
  const initializer = Node.isPropertyAssignment(property) ? property.getInitializer() : undefined;
  if (initializer && Node.isArrowFunction(initializer)) {
    const parameters = initializer.getParameters();
    if (parameters.length === 0) return text;
    const [parameter] = parameters;
    const name = parameter.getNameNode();
    const plain =
      parameters.length === 1 &&
      Node.isIdentifier(name) &&
      !parameter.getInitializer() &&
      !parameter.isRestParameter() &&
      !parameter.getQuestionTokenNode() &&
      !parameter.getTypeNode();
    if (plain) {
      const pattern = name.getText() === 'route' ? '{ route }' : `{ route: ${name.getText()} }`;
      return `${initializer.isAsync() ? 'async ' : ''}(${pattern}) ${text.slice(text.indexOf('=>'))}`;
    }
  }
  return `({ route }) => ${callOf(text, 'route')}`;
}
