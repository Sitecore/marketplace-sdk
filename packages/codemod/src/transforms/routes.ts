import { Node } from 'ts-morph';
import { awaited, clientCalls } from '../sdk.js';
import type { Transform } from '../transform.js';

/** Queries 1.0 removes, with what to use instead. */
const REMOVED_QUERIES: Record<string, string> = {
  'host.route':
    "The 'host.route' query is removed: no host ever answered it. For clicks on the app's top-bar items use client.on('host.route', ({ route }) => …).",
  'host.user':
    "The 'host.user' query is removed. Read the user from client.query('host.state') (its userInfo), or use client.query('application.context').",
};

/**
 * The route APIs: `emitRouteEvent(path)` is `setRoute(path)`, synchronous and without a return
 * value. The `host.route` and `host.user` queries are gone.
 */
export const routes: Transform = {
  name: 'routes',
  run(sourceFile, edits) {
    for (const { call, callee } of clientCalls(sourceFile, 'emitRouteEvent', 'any')) {
      const { node: value, isAwaited } = awaited(call);
      const parent = value.getParent();
      const text = sourceFile.getFullText();
      const renamed = text.slice(call.getStart(), callee.getNameNode().getStart()) + 'setRoute' + text.slice(callee.getNameNode().getEnd(), call.getEnd());
      // Nothing to wait for any more.
      edits.replace(isAwaited ? value : call, renamed);
      if (!isAwaited && parent && Node.isPropertyAccessExpression(parent) && parent.getExpression() === value) {
        edits.todo(call, 'setRoute() is synchronous and returns nothing. Remove what is chained to it.');
      }
    }

    for (const { call, key } of clientCalls(sourceFile, 'query', Object.keys(REMOVED_QUERIES))) {
      if (key !== undefined && key in REMOVED_QUERIES) edits.todo(call, REMOVED_QUERIES[key]);
    }
  },
};
