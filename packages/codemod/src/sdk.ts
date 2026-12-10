import type { FileEdits } from './edits.js';
import {
  CallExpression,
  ImportSpecifier,
  Node,
  PropertyAccessExpression,
  SourceFile,
  SyntaxKind,
  Type,
} from 'ts-morph';

/** The packages whose 0.x API the codemod rewrites. */
export const CLIENT_PACKAGE = '@sitecore-marketplace-sdk/client';
export const CORE_PACKAGE = '@sitecore-marketplace-sdk/core';
export const SDK_PACKAGES = [CLIENT_PACKAGE, CORE_PACKAGE];
/** The 0.x packages of the Sitecore APIs, which `@sitecore-marketplace-sdk/api` replaces. */
export const API_PACKAGES = ['@sitecore-marketplace-sdk/xmc', '@sitecore-marketplace-sdk/ai'];

/** The keys a 0.x client knows without a module: host features. */
export const HOST_QUERY_KEYS = [
  'host.user',
  'host.state',
  'host.route',
  'pages.context',
  'application.context',
  'site.context',
  'application.urlState',
];
export const HOST_MUTATION_KEYS = ['pages.reloadCanvas', 'pages.context', 'application.urlState'];
export const HOST_EVENT_KEYS = ['pages.content.layoutUpdated', 'pages.content.fieldsUpdated'];

/** Keys the `xmc` and `ai` modules add. */
export const isModuleKey = (key: string) => /^(xmc|ai)\.[\w.]+$/.test(key);

/**
 * Whether a call has the key of a Sitecore API operation, or a key that can only be one of
 * several of them. The api transform rewrites or flags those.
 */
export const isApiCall = ({ key, keys }: Pick<ClientCall, 'key' | 'keys'>) =>
  key !== undefined ? isModuleKey(key) : keys !== undefined && keys.every(isModuleKey);

/** The named imports of a file that come from the SDK packages, or from `packages`. */
export function sdkImportSpecifiers(sourceFile: SourceFile, packages = SDK_PACKAGES): ImportSpecifier[] {
  return sourceFile
    .getImportDeclarations()
    .filter((declaration) => packages.includes(declaration.getModuleSpecifierValue()))
    .flatMap((declaration) => declaration.getNamedImports());
}

/** The local names under which a file imports the SDK packages as a namespace (`import * as sdk`). */
export function sdkNamespaceNames(sourceFile: SourceFile, packages = SDK_PACKAGES): string[] {
  return sourceFile
    .getImportDeclarations()
    .filter((declaration) => packages.includes(declaration.getModuleSpecifierValue()))
    .map((declaration) => declaration.getNamespaceImport()?.getText())
    .filter((name): name is string => name !== undefined);
}

/** Whether an identifier in this file is the SDK export `exportName`, under any local name. */
export function isSdkImport(node: Node, exportName: string, packages = SDK_PACKAGES): boolean {
  if (Node.isIdentifier(node)) {
    return sdkImportSpecifiers(node.getSourceFile(), packages).some(
      (specifier) =>
        specifier.getName() === exportName &&
        (specifier.getAliasNode()?.getText() ?? specifier.getName()) === node.getText(),
    );
  }
  if (Node.isPropertyAccessExpression(node)) {
    return (
      node.getName() === exportName &&
      sdkNamespaceNames(node.getSourceFile(), packages).includes(node.getExpression().getText())
    );
  }
  return false;
}

/** Whether a declaration comes from an installed SDK package, not from the app's own code. */
function isDeclaredBySdk(type: Type): boolean {
  const declarations = type.getSymbol()?.getDeclarations() ?? type.getAliasSymbol()?.getDeclarations() ?? [];
  return declarations.some((declaration) => {
    const path = declaration.getSourceFile().getFilePath().replace(/\\/g, '/');
    return path.includes('/node_modules/') && path.includes('marketplace-sdk');
  });
}

/** The parts of a type once `null` and `undefined` are taken away. */
function parts(type: Type): Type[] {
  const nonNullable = type.getNonNullableType();
  return nonNullable.isUnion() ? nonNullable.getUnionTypes() : [nonNullable];
}

/**
 * Whether a type is one of the named SDK types. `resources`, `touchpoints` and the other removed
 * fields are typed `any` in 0.x through the index signatures, so the rename rules look at the
 * type of the object, never at the type of the field.
 */
export function isSdkType(type: Type, names: string[]): boolean {
  return parts(type).some((part) => {
    const name = part.getSymbol()?.getName() ?? part.getAliasSymbol()?.getName();
    return name !== undefined && names.includes(name) && isDeclaredBySdk(part);
  });
}

/**
 * Whether an expression is the client: `yes` when its type is `ClientSDK`, `no` when it has
 * another type, `unknown` when it has no type the codemod can read (`any`, or the SDK is not
 * installed). An `unknown` receiver is only rewritten when the call can't be anything else.
 */
export function clientReceiver(expression: Node): 'yes' | 'no' | 'unknown' {
  const type = expression.getType();
  if (type.isAny() || type.isUnknown()) return 'unknown';
  const all = parts(type);
  if (all.length === 0) return 'unknown';
  if (all.some((part) => part.getSymbol()?.getName() === 'ClientSDK')) return 'yes';
  return all.every((part) => part.isAny() || part.isUnknown()) ? 'unknown' : 'no';
}

export interface ClientCall {
  call: CallExpression;
  callee: PropertyAccessExpression;
  /** The expression the method is called on, as written: `client`, `this.sdk`, `(client as any)`. */
  receiver: Node;
  /**
   * The first argument when it is a string literal, or an expression whose type is the literal
   * type of one API key, as in a `case` of a `switch` on the key.
   */
  key: string | undefined;
  /** Without `key`: the string literals the type of the first argument allows, when it allows several. */
  keys?: string[];
}

/** The string literals the type of an expression allows, in order, or none when it allows any other value. */
function literalTypes(expression: Node): string[] {
  const type = expression.getType();
  const parts = type.isUnion() ? type.getUnionTypes() : [type];
  if (parts.some((part) => !part.isStringLiteral())) return [];
  return parts.map((part) => String(part.getLiteralValue())).sort();
}

/**
 * The calls of a client method in a file: `client.query(...)`, `client?.mutate(...)`.
 *
 * `knownKeys` decides the calls whose receiver has no readable type: they count only when their
 * first argument is one of these keys, or an `xmc.` / `ai.` key when `moduleKeys` is set. Pass
 * `'any'` for a method name no other library uses.
 */
export function clientCalls(
  sourceFile: SourceFile,
  method: string,
  knownKeys: string[] | 'any',
  moduleKeys = false,
): ClientCall[] {
  const found: ClientCall[] = [];
  for (const call of sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)) {
    const callee = call.getExpression();
    if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== method) continue;
    const receiver = callee.getExpression();
    const first = call.getArguments()[0];
    let key = first && Node.isStringLiteral(first) ? first.getLiteralValue() : first && Node.isNoSubstitutionTemplateLiteral(first) ? first.getLiteralValue() : undefined;
    const kind = clientReceiver(receiver);
    if (kind === 'no') continue;
    let keys: string[] | undefined;
    if (key === undefined && first) {
      const literals = literalTypes(first);
      if (literals.length === 1 && isModuleKey(literals[0])) key = literals[0];
      else if (literals.length > 1) keys = literals;
    }
    if (kind === 'unknown') {
      const unmistakable =
        knownKeys === 'any' ||
        (key !== undefined && (knownKeys.includes(key) || (moduleKeys && isModuleKey(key))));
      if (!unmistakable) continue;
    }
    found.push({ call, callee, receiver, key, keys });
  }
  return found;
}

/** The node a call's value flows to: the call itself, its parentheses, and an `await` around it. */
export function awaited(call: Node): { node: Node; isAwaited: boolean } {
  let node: Node = call;
  let isAwaited = false;
  for (;;) {
    const parent = node.getParent();
    if (parent && Node.isParenthesizedExpression(parent)) node = parent;
    else if (parent && Node.isAwaitExpression(parent) && !isAwaited) {
      node = parent;
      isAwaited = true;
    } else return { node, isAwaited };
  }
}

/** A named property of an object literal: `name: value`, or the shorthand `name`. */
export function propertyValue(object: Node | undefined, name: string): { node: Node; text: string; isMethod: boolean } | undefined {
  if (!object || !Node.isObjectLiteralExpression(object)) return undefined;
  const property = object.getProperty(name);
  if (!property) return undefined;
  if (Node.isPropertyAssignment(property)) {
    return { node: property, text: property.getInitializerOrThrow().getText(), isMethod: false };
  }
  if (Node.isShorthandPropertyAssignment(property)) return { node: property, text: name, isMethod: false };
  return { node: property, text: property.getText(), isMethod: true };
}

/** `fn(arg)` for a function written as `text`: an identifier is called as is, anything else in parentheses. */
export function callOf(text: string, argument: string): string {
  return /^[\w$.]+$/.test(text) ? `${text}(${argument})` : `(${text})(${argument})`;
}

/**
 * Replaces `object.property` with `object`, and keeps an optional chain whole:
 * `res?.data.items` becomes `res?.items`, not `res.items`. `optional` says whether the chain that
 * goes is optional, when it is longer than one property: `res.data?.data.items` is `res?.items`.
 */
export function dropProperty(
  edits: FileEdits,
  access: PropertyAccessExpression,
  objectText: string,
  optional = access.hasQuestionDotToken(),
): void {
  edits.replace(access, objectText + chainSuffix(access, optional));
}

/** What keeps an optional chain whole where `access` goes: `?`, `?.`, or nothing. */
export function chainSuffix(access: PropertyAccessExpression, optional = access.hasQuestionDotToken()): string {
  const parent = access.getParent();
  if (!optional || !parent) return '';
  const continues =
    (Node.isPropertyAccessExpression(parent) || Node.isElementAccessExpression(parent) || Node.isCallExpression(parent)) &&
    parent.getExpression() === access &&
    !parent.hasQuestionDotToken();
  if (!continues) return '';
  return Node.isPropertyAccessExpression(parent) ? '?' : '?.';
}

/** Whether a file is JavaScript, where the output must have no TypeScript syntax. */
export const isJavaScript = (sourceFile: SourceFile) => /\.(js|jsx|mjs|cjs)$/i.test(sourceFile.getFilePath());
