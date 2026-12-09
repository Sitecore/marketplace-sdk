import {
  BindingName,
  CallExpression,
  ImportDeclaration,
  Node,
  SourceFile,
  SyntaxKind,
} from 'ts-morph';
import { dedent, type FileEdits } from '../edits.js';
import {
  API_PACKAGES,
  awaited,
  clientCalls,
  dropProperty,
  isApiCall,
  isModuleKey,
  isSdkImport,
  isSdkType,
  propertyValue,
  sdkImportSpecifiers,
  type ClientCall,
} from '../sdk.js';
import type { Transform } from '../transform.js';
import { noteIfUnguarded, referencesTo } from './results.js';

/** The entry points of `@sitecore-marketplace-sdk/api` the rewritten code imports from. */
const API_ENTRY = '@sitecore-marketplace-sdk/api';
const SERVER_ENTRY = '@sitecore-marketplace-sdk/api/server';

/** The API of each 0.x key prefix: `xmc.sites.listSites` is `api.sites.listSites`. */
const APIS: Record<string, string> = {
  'xmc.agent': 'agent',
  'xmc.authoring': 'authoring',
  'xmc.contentTransfer': 'contentTransfer',
  // Preview and Delivery are one API in 1.0: the Sitecore context ID of a call selects one.
  'xmc.preview': 'content',
  'xmc.live': 'content',
  'xmc.pages': 'pages',
  'xmc.search': 'search',
  'xmc.sites': 'sites',
  'ai.skills': 'skills',
};

/** The APIs of the 0.x server clients. `preview` and `live` are `content` in 1.0. */
const SERVER_APIS = [
  'agent',
  'authoring',
  'contentTransfer',
  'live',
  'pages',
  'preview',
  'search',
  'sites',
  'skills',
];

/** The xmapp operations that are Pages operations in 1.0. Each other one is the Sites operation of the same name. */
const XMAPP_ON_PAGES = ['getLivePageState', 'listPageVariants'];

/** The namespaces of request and response types, one per API. 0.x also had each with an `experimental_` prefix. */
const NAMESPACES = [
  'Agent',
  'Authoring',
  'Content',
  'ContentTransfer',
  'Pages',
  'Search',
  'Sites',
  'Skills',
];

/** Exports of xmc and ai 0.x that 1.0 has, with their 1.0 name and the entry point that has it. */
const MOVED: Record<string, { name: string; entry: string }> = {
  experimental_createXMCClient: { name: 'createAPIServerClient', entry: SERVER_ENTRY },
  experimental_createAIClient: { name: 'createAPIServerClient', entry: SERVER_ENTRY },
  ...Object.fromEntries(
    NAMESPACES.flatMap((name) => [
      [name, { name, entry: API_ENTRY }],
      [`experimental_${name}`, { name, entry: API_ENTRY }],
    ]),
  ),
};

/** The modules of 0.x. In 1.0 the API client is created from the `ClientSDK`. */
const MODULES = ['XMC', 'AI'];

/** Exports of xmc and ai 0.x that 1.0 has no counterpart of, with what to use instead. */
const REMOVED: Record<string, string> = {
  experimental_XMC: 'Use APIClient, the type of the client createAPIServerClient() returns.',
  experimental_AI: 'Use APIClient, the type of the client createAPIServerClient() returns.',
  experimental_XMCConfig: 'Use HttpTransportOptions from @sitecore-marketplace-sdk/api/server.',
  experimental_AIConfig: 'Use HttpTransportOptions from @sitecore-marketplace-sdk/api/server.',
  AgentApi: 'Use AgentClient.',
  AuthoringApi: 'Use AuthoringClient.',
  ContentApi: 'Use ContentClient.',
  ContentTransferApi: 'Use ContentTransferClient.',
  PagesApi: 'Use PagesClient.',
  SearchApi: 'Use SearchClient.',
  SitesApi: 'Use SitesClient.',
  SkillsApi: 'Use SkillsClient.',
  QueryMap:
    'Import it from @sitecore-marketplace-sdk/client. It no longer has the xmc.* and ai.* keys.',
  MutationMap:
    'Import it from @sitecore-marketplace-sdk/client. It no longer has the xmc.* and ai.* keys.',
  Xmapp: 'The xmapp API is removed in 1.0. Its types are in Sites and Pages, under the same names.',
};

const UNGUARDED =
  'An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.';
const EDGE_PLATFORM =
  'The API package no longer reads EDGE_PLATFORM_PROXY_URL. Pass the URL to createAPIServerClient({ baseUrl }).';

/** What the 0.x code read to reach the value a 1.0 call resolves with. */
const dataPath = (depth: number) => '.data'.repeat(depth);

/** For a result that the code reads more of than its data. */
const resultHint = (depth: number) =>
  `This API call now resolves with what 0.x had in ${dataPath(depth)}, and rejects with an APIError when the API answers with an HTTP error status. Replace the other fields read from this result: handle a failure (${depth === 2 ? '.isError, .isSuccess, .data.error' : '.error'}) with try/catch, and pass raw: true for the response.`;

/** For a result that goes to other code as it is. */
const passedOn = (depth: number) =>
  `This now resolves with what 0.x had in ${dataPath(depth)}, and rejects with an APIError when the API answers with an HTTP error status. Check the code that uses it.`;

/**
 * Sitecore API calls move from the `xmc` and `ai` packages to `@sitecore-marketplace-sdk/api`.
 *
 * In the browser, `client.query('xmc.sites.listSites', { params })` becomes
 * `createAPIClient(client).sites.listSites(params)`, or `api.sites.listSites(params)` after a
 * `ClientSDK.init()` with the modules in the same function. On a server,
 * `await experimental_createXMCClient(config)` becomes `createAPIServerClient(config)`. A call
 * resolves with the data: `.data.data` of a query, `.data` of a mutation and of the server client,
 * is dropped where the code reads only that. What else it reads of the result gets a TODO.
 */
export const api: Transform = {
  name: 'api',
  run(sourceFile, edits) {
    const imports = new ApiImports(sourceFile, edits);
    const hoists = modules(imports, edits);
    serverClientFactories(imports, edits);

    // Inner calls first: an outer call moves the parameters, with the inner call rewritten in them.
    const byPositionDescending = <T extends Node>(nodes: T[]) =>
      nodes.sort((a, b) => b.getStart() - a.getStart());
    const serverCalls = sourceFile
      .getDescendantsOfKind(SyntaxKind.CallExpression)
      .filter(isServerCall);
    for (const call of byPositionDescending(serverCalls)) serverCall(call, edits);
    // A key that can be an API key among others is flagged here too; the results rule has the rest.
    const mayCallApi = (call: ClientCall) => isApiCall(call) || !!call.keys?.some(isModuleKey);
    const browserCalls = [
      ...clientCalls(sourceFile, 'query', [], true)
        .filter(mayCallApi)
        .map((call) => ({ call, depth: 2 })),
      ...clientCalls(sourceFile, 'mutate', [], true)
        .filter(mayCallApi)
        .map((call) => ({ call, depth: 1 })),
    ].sort((a, b) => b.call.call.getStart() - a.call.call.getStart());
    for (const { call, depth } of browserCalls) {
      if (browserCall(call, depth, hoists, edits)) imports.need('createAPIClient');
    }

    for (const hoist of hoists.filter((candidate) => candidate.used)) {
      const indent = edits.indentAt(hoist.statement.getStart());
      edits.insert(
        hoist.statement.getEnd(),
        `\n${indent}const api = createAPIClient(${hoist.client.getText()});`,
      );
    }
    imports.write();

    for (const identifier of sourceFile.getDescendantsOfKind(SyntaxKind.Identifier)) {
      if (identifier.getText() === 'EDGE_PLATFORM_PROXY_URL') edits.todo(identifier, EDGE_PLATFORM);
    }
    for (const literal of sourceFile.getDescendantsOfKind(SyntaxKind.StringLiteral)) {
      if (literal.getLiteralValue() === 'EDGE_PLATFORM_PROXY_URL')
        edits.todo(literal, EDGE_PLATFORM);
    }
  },
};

/**
 * The imports of xmc and ai, which move to the entry points of the API package. Each name is
 * renamed where it is used, and the declarations are written once the calls are rewritten, with
 * what those need.
 */
class ApiImports {
  readonly declarations: ImportDeclaration[];
  private readonly specifiers: Array<{ text: string; entry: string; typeOnly: boolean }> = [];
  private readonly needed = new Set<string>();
  private readonly notes: string[] = [];

  constructor(
    private readonly sourceFile: SourceFile,
    private readonly edits: FileEdits,
  ) {
    const all = sourceFile
      .getImportDeclarations()
      .filter((declaration) => API_PACKAGES.includes(declaration.getModuleSpecifierValue()));
    for (const declaration of all.filter(
      (candidate) => candidate.getNamespaceImport() || candidate.getDefaultImport(),
    )) {
      edits.todo(
        declaration,
        'The xmc and ai packages are replaced by @sitecore-marketplace-sdk/api. Import the names this file uses from it.',
      );
    }
    this.declarations = all.filter(
      (declaration) => !declaration.getNamespaceImport() && !declaration.getDefaultImport(),
    );

    for (const declaration of this.declarations) {
      for (const specifier of declaration.getNamedImports()) {
        const name = specifier.getName();
        const alias = specifier.getAliasNode()?.getText();
        const typeOnly = declaration.isTypeOnly() || specifier.isTypeOnly();
        if (MODULES.includes(name)) continue;
        const moved = MOVED[name];
        if (!moved) {
          this.notes.push(
            `${name} is not in @sitecore-marketplace-sdk/api.${REMOVED[name] ? ` ${REMOVED[name]}` : ''}`,
          );
          this.specifiers.push({
            text: specifier.getText().replace(/^type\s+/, ''),
            entry: API_ENTRY,
            typeOnly,
          });
          continue;
        }
        this.specifiers.push({
          text: alias ? `${moved.name} as ${alias}` : moved.name,
          entry: moved.entry,
          typeOnly,
        });
        if (alias || moved.name === name) continue;
        for (const reference of referencesTo(specifier.getNameNode())) {
          const parent = reference.getParent();
          // { experimental_Sites } and export { experimental_Sites } keep the name they give.
          if (Node.isShorthandPropertyAssignment(parent))
            edits.replace(reference, `${name}: ${moved.name}`);
          else if (Node.isExportSpecifier(parent) && !parent.getAliasNode())
            edits.replace(reference, `${moved.name} as ${name}`);
          else edits.replace(reference, moved.name);
        }
      }
    }
  }

  /** Whether an identifier is the 0.x export `exportName` of xmc or ai. */
  is(node: Node, exportName: string): boolean {
    return isSdkImport(node, exportName, API_PACKAGES);
  }

  /** The places in the file where the 0.x export `exportName` of xmc or ai is used. */
  referencesOf(exportName: string): Node[] {
    return sdkImportSpecifiers(this.sourceFile, API_PACKAGES)
      .filter((specifier) => specifier.getName() === exportName)
      .flatMap((specifier) => referencesTo(specifier.getAliasNode() ?? specifier.getNameNode()));
  }

  /** Adds an export of the API package that the rewritten code calls. */
  need(name: string): void {
    const imported = this.sourceFile
      .getImportDeclarations()
      .filter((declaration) => declaration.getModuleSpecifierValue() === API_ENTRY)
      .some((declaration) =>
        declaration.getNamedImports().some((specifier) => specifier.getName() === name),
      );
    if (!imported) this.needed.add(name);
  }

  /**
   * Replaces the first declaration with the imports of the API package, and removes the others.
   * Without one, the imports go below the file's last import.
   */
  write(): void {
    const groups = new Map<string, Map<string, boolean>>([
      [API_ENTRY, new Map([...this.needed].map((name) => [name, false]))],
      [SERVER_ENTRY, new Map()],
    ]);
    for (const { text, entry, typeOnly } of this.specifiers) {
      const group = groups.get(entry)!;
      group.set(text, (group.get(text) ?? true) && typeOnly);
    }
    const [first, ...rest] = this.declarations;
    const template = first ?? this.sourceFile.getImportDeclarations().at(-1);
    const quote = template?.getModuleSpecifier().getText()[0] ?? "'";
    const semicolon = template && !template.getText().endsWith(';') ? '' : ';';
    const lines = [...groups]
      .filter(([, group]) => group.size > 0)
      .map(([entry, group]) => {
        const allTypes = [...group.values()].every(Boolean);
        const names = [...group].map(([text, typeOnly]) =>
          typeOnly && !allTypes ? `type ${text}` : text,
        );
        return `import ${allTypes ? 'type ' : ''}{ ${names.join(', ')} } from ${quote}${entry}${quote}${semicolon}`;
      });

    for (const declaration of rest) this.remove(declaration);
    if (first) {
      if (lines.length > 0) this.edits.replace(first, lines.join('\n'));
      else this.remove(first);
      for (const note of this.notes) this.edits.todo(first, note);
    } else if (lines.length > 0) {
      if (template) this.edits.insert(template.getEnd(), '\n' + lines.join('\n'));
      else this.edits.insert(0, lines.join('\n') + '\n\n');
    }
  }

  /** Removes a declaration with its line. */
  private remove(declaration: ImportDeclaration): void {
    const text = this.sourceFile.getFullText();
    const end =
      declaration.getEnd() +
      (/^[ \t]*\r?\n/.exec(text.slice(declaration.getEnd()))?.[0].length ?? 0);
    this.edits.replace([declaration.getStart(), end], '');
  }
}

/** A `ClientSDK.init()` that registered the modules, whose client the API calls below it can use. */
interface Hoist {
  /** The name of the variable the client goes into */
  client: Node;
  statement: Node;
  used: boolean;
}

/**
 * `modules: [XMC, AI]` goes: the API client is created from the client. Returns the `init()` calls
 * that had the modules and whose client lands in a variable: an API call below one, in the same
 * block, uses an `api` declared after it.
 */
function modules(imports: ApiImports, edits: FileEdits): Hoist[] {
  const hoists: Hoist[] = [];
  const lists = new Map<Node, Node[]>();
  for (const name of MODULES) {
    for (const reference of imports.referencesOf(name)) {
      const list = reference.getParent();
      const property = list?.getParent();
      if (
        Node.isArrayLiteralExpression(list) &&
        Node.isPropertyAssignment(property) &&
        property.getName() === 'modules'
      ) {
        lists.set(list, [...(lists.get(list) ?? []), reference]);
      } else {
        edits.todo(
          reference,
          `${name} is removed in 1.0. Create the API client from the client instead: createAPIClient(client) from @sitecore-marketplace-sdk/api.`,
        );
      }
    }
  }

  for (const [list, found] of lists) {
    const property = list.getParentOrThrow();
    const elements = list.asKindOrThrow(SyntaxKind.ArrayLiteralExpression).getElements();
    if (elements.every((element) => found.includes(element))) edits.removeListItem(property);
    else {
      edits.removeListItems(found);
      edits.todo(
        property,
        'ClientSDK.init() has no modules option in 1.0. A module of the app sends its requests with client.fetch() instead.',
      );
    }

    const hoist = initClient(property.getParentOrThrow());
    if (hoist) hoists.push(hoist);
  }
  return hoists;
}

/** The variable that `await ClientSDK.init(options)` goes into, for the options object of the call. */
function initClient(options: Node): Hoist | undefined {
  const call = options.getParent();
  if (!Node.isCallExpression(call) || call.getArguments()[0] !== options) return undefined;
  const callee = call.getExpression();
  if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== 'init') return undefined;
  if (
    !isSdkImport(callee.getExpression(), 'ClientSDK') &&
    callee.getExpression().getText() !== 'ClientSDK'
  )
    return undefined;

  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();
  if (!isAwaited || !consumer) return undefined;
  if (Node.isVariableDeclaration(consumer) && Node.isIdentifier(consumer.getNameNode())) {
    const statement = consumer.getFirstAncestorByKind(SyntaxKind.VariableStatement);
    return statement ? { client: consumer.getNameNode(), statement, used: false } : undefined;
  }
  if (
    Node.isBinaryExpression(consumer) &&
    consumer.getOperatorToken().getKind() === SyntaxKind.EqualsToken &&
    Node.isIdentifier(consumer.getLeft()) &&
    Node.isExpressionStatement(consumer.getParent())
  ) {
    return { client: consumer.getLeft(), statement: consumer.getParentOrThrow(), used: false };
  }
  return undefined;
}

/** `await experimental_createXMCClient(config)` is `createAPIServerClient(config)`, without the await. */
function serverClientFactories(imports: ApiImports, edits: FileEdits): void {
  for (const name of ['experimental_createXMCClient', 'experimental_createAIClient']) {
    for (const reference of imports.referencesOf(name)) {
      const call = reference.getParent();
      if (!Node.isCallExpression(call) || call.getExpression() !== reference) continue;
      let parent = call.getParent();
      while (parent && Node.isParenthesizedExpression(parent)) parent = parent.getParent();
      if (parent && Node.isAwaitExpression(parent)) {
        edits.replace([parent.getStart(), parent.getExpression().getStart()], '');
      } else if (
        Node.isPropertyAccessExpression(parent) &&
        ['then', 'catch', 'finally'].includes(parent.getName())
      ) {
        edits.todo(
          call,
          'createAPIServerClient() returns the client itself, not a promise. Remove what is chained to it.',
        );
      }
    }
  }
}

/** Whether an expression is the client that experimental_createXMCClient() or experimental_createAIClient() resolved with. */
function isServerClient(expression: Node): boolean {
  // With xmc 0.x installed, the type says it.
  if (isSdkType(expression.getType(), ['experimental_XMC', 'experimental_AI'])) return true;
  // Without, the variable it went into: in this file, or imported from another one.
  if (!Node.isIdentifier(expression)) return false;
  const symbol = expression.getSymbol();
  const target = symbol?.isAlias() ? symbol.getAliasedSymbol() : symbol;
  return (target?.getDeclarations() ?? []).some((declaration) => {
    let initializer = Node.isVariableDeclaration(declaration)
      ? declaration.getInitializer()
      : undefined;
    while (
      initializer &&
      (Node.isAwaitExpression(initializer) || Node.isParenthesizedExpression(initializer))
    ) {
      initializer = initializer.getExpression();
    }
    if (!initializer || !Node.isCallExpression(initializer)) return false;
    const callee = initializer.getExpression();
    return (
      isSdkImport(callee, 'experimental_createXMCClient', API_PACKAGES) ||
      isSdkImport(callee, 'experimental_createAIClient', API_PACKAGES)
    );
  });
}

/** `xmc.sites.listSites(…)` on the 0.x server client. */
function isServerCall(call: CallExpression): boolean {
  const callee = call.getExpression();
  if (!Node.isPropertyAccessExpression(callee)) return false;
  const api = callee.getExpression();
  return (
    Node.isPropertyAccessExpression(api) &&
    SERVER_APIS.includes(api.getName()) &&
    isServerClient(api.getExpression())
  );
}

/** A call of the server client: the same method in 1.0, which resolves with what 0.x had in `.data`. */
function serverCall(call: CallExpression, edits: FileEdits): void {
  const api = call
    .getExpression()
    .asKindOrThrow(SyntaxKind.PropertyAccessExpression)
    .getExpression();
  const nameNode = api.asKindOrThrow(SyntaxKind.PropertyAccessExpression).getNameNode();
  if (nameNode.getText() === 'preview' || nameNode.getText() === 'live')
    edits.replace(nameNode, 'content');
  apiResult(call, 1, edits);
}

/** The method of the API client that replaces the 0.x key, such as `sites.listSites`. */
function methodOf(key: string): string | undefined {
  const [moduleName, apiName, operation, ...more] = key.split('.');
  const name = APIS[`${moduleName}.${apiName}`];
  return name && operation && more.length === 0 ? `${name}.${operation}` : undefined;
}

/** Options of a 0.x API call that the method of the API client takes as they are. */
const KEPT_OPTIONS = ['timeoutMs'];

/** An expression that can be read twice: `client`, `this.client`, `props.sdk`. */
function isPlainReference(node: Node): boolean {
  if (Node.isIdentifier(node) || node.getKind() === SyntaxKind.ThisKeyword) return true;
  return (
    Node.isPropertyAccessExpression(node) &&
    !node.hasQuestionDotToken() &&
    isPlainReference(node.getExpression())
  );
}

/** Whether `a ? b : c` needs parentheses in the place of `node`. */
function needsParentheses(node: Node): boolean {
  const parent = node.getParent();
  if (!parent) return false;
  if (
    Node.isParenthesizedExpression(parent) ||
    Node.isVariableDeclaration(parent) ||
    Node.isReturnStatement(parent) ||
    Node.isPropertyAssignment(parent) ||
    Node.isArrayLiteralExpression(parent) ||
    Node.isArrowFunction(parent)
  ) {
    return false;
  }
  if (Node.isCallExpression(parent)) return parent.getExpression() === node;
  if (Node.isBinaryExpression(parent)) {
    return (
      parent.getOperatorToken().getKind() !== SyntaxKind.EqualsToken || parent.getRight() !== node
    );
  }
  return true;
}

/**
 * `client.query('xmc.sites.listSites', { params })`. Returns whether the call was rewritten, which
 * needs `createAPIClient`.
 */
function browserCall(
  { call, callee, receiver, key, keys }: ClientCall,
  depth: number,
  hoists: Hoist[],
  edits: FileEdits,
): boolean {
  if (key === undefined) {
    // A key whose type allows several API keys: one call for several operations.
    const example = keys!.filter(isModuleKey).find((candidate) => methodOf(candidate));
    edits.todo(
      call,
      `The key of this call can be one of several API keys, so this call is not rewritten. In 1.0 an API call is a method of the API client, and resolves with what 0.x had in ${dataPath(depth)}: call the method of each key${example ? `, such as createAPIClient(client).${methodOf(example)}(params) for '${example}'` : ''}.`,
    );
    return false;
  }
  const [moduleName, apiName, operation, ...more] = key.split('.');
  if (apiName === 'xmapp' && moduleName === 'xmc' && operation && more.length === 0) {
    const target = XMAPP_ON_PAGES.includes(operation) ? 'pages' : 'sites';
    edits.todo(
      call,
      `The xmapp API is removed in 1.0. Use ${target}.${operation} of the API client, the same operation at the same URL: createAPIClient(client).${target}.${operation}(params) resolves with what 0.x had in ${dataPath(depth)}.`,
    );
    return false;
  }
  const name = APIS[`${moduleName}.${apiName}`];
  if (!name || !operation || more.length > 0) {
    edits.todo(call, `'${key}' has no method in @sitecore-marketplace-sdk/api.`);
    return false;
  }
  const byHand = (reason: string) => {
    edits.todo(
      call,
      `${reason} Rewrite it as createAPIClient(client).${name}.${operation}(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in ${dataPath(depth)}.`,
    );
    return false;
  };

  const client = Node.isParenthesizedExpression(receiver) ? receiver.getExpression() : receiver;
  // client?.query(…) is made when there is a client, and is undefined without one.
  const optional = callee.hasQuestionDotToken();
  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();
  const chained =
    (Node.isPropertyAccessExpression(consumer) ||
      Node.isElementAccessExpression(consumer) ||
      Node.isCallExpression(consumer)) &&
    consumer.getExpression() === value;
  const statement = Node.isExpressionStatement(consumer) ? consumer : undefined;
  const inBlock = (node: Node | undefined) =>
    Node.isBlock(node) ||
    Node.isSourceFile(node) ||
    Node.isCaseClause(node) ||
    Node.isDefaultClause(node);
  if (
    optional &&
    (!isPlainReference(client) ||
      (chained && !isAwaited) ||
      (statement && !inBlock(statement.getParent())))
  ) {
    return byHand('The client may be missing here, so this call is not rewritten.');
  }

  const [, options, ...extra] = call.getArguments();
  let params = '';
  if (options) {
    if (!Node.isObjectLiteralExpression(options) || extra.length > 0) {
      return byHand('The options of this call are not written out, so this call is not rewritten.');
    }
    const named = (property: Node, names: string[]) =>
      (Node.isPropertyAssignment(property) || Node.isShorthandPropertyAssignment(property)) &&
      names.includes(property.getName());
    const others = options
      .getProperties()
      .filter((property) => !named(property, ['params', ...KEPT_OPTIONS]));
    if (others.length > 0) {
      return byHand(
        `API methods take the params of 0.x and ${KEPT_OPTIONS.join(', ')}, and no other option.`,
      );
    }
    const paramsValue = propertyValue(options, 'params');
    if (options.getProperties().some((property) => named(property, KEPT_OPTIONS))) {
      // { params: { path, query }, timeoutMs } is { path, query, timeoutMs } in 1.0.
      if (paramsValue) spreadParams(paramsValue.node, edits);
      params = edits.render(options);
    } else if (paramsValue && Node.isPropertyAssignment(paramsValue.node)) {
      params = dedent(edits.render(paramsValue.node.getInitializerOrThrow()), edits.indentUnit);
    } else if (paramsValue) {
      params = paramsValue.text;
    }
  }

  const symbol = Node.isIdentifier(client) ? client.getSymbol()?.compilerSymbol : undefined;
  const hoist = hoists.find(
    (candidate) =>
      symbol !== undefined &&
      symbol === candidate.client.getSymbol()?.compilerSymbol &&
      call.getStart() > candidate.statement.getEnd() &&
      call.getEnd() <= candidate.statement.getParentOrThrow().getEnd() &&
      // `api` is free in the block the declaration goes in.
      !candidate.statement
        .getParentOrThrow()
        .getDescendantsOfKind(SyntaxKind.Identifier)
        .some((identifier) => identifier.getText() === 'api'),
  );
  if (hoist) hoist.used = true;
  const apiClient = hoist ? 'api' : `createAPIClient(${client.getText()})`;
  const method = `${apiClient}.${name}.${operation}(${params})`;
  if (!optional) {
    edits.replace(call, method);
  } else {
    // The await goes inside the condition, so the value is still undefined without a client.
    let target: Node = call;
    while (Node.isParenthesizedExpression(target.getParent())) target = target.getParentOrThrow();
    const awaitNode = target.getParent();
    if (isAwaited && Node.isAwaitExpression(awaitNode)) target = awaitNode;
    const run = target === call ? method : `await ${method}`;
    if (statement) {
      edits.replace(statement, `if (${client.getText()}) ${run};`);
    } else {
      const conditional = `${client.getText()} ? ${run} : undefined`;
      edits.replace(target, needsParentheses(target) ? `(${conditional})` : conditional);
    }
  }
  apiResult(call, depth, edits);
  return true;
}

/**
 * `params: { path, query }` in options that have more than the params: its properties take its
 * place, one level of indentation less. `params: value` becomes `...value`.
 */
function spreadParams(property: Node, edits: FileEdits): void {
  if (!Node.isPropertyAssignment(property)) {
    edits.replace(property, `...${property.getText()}`);
    return;
  }
  const value = property.getInitializerOrThrow();
  if (!Node.isObjectLiteralExpression(value)) {
    edits.replace(property, `...${edits.render(value)}`);
    return;
  }
  if (value.getProperties().length === 0) {
    edits.removeListItem(property);
    return;
  }
  const inside = edits
    .renderRange(value.getStart() + 1, value.getEnd() - 1)
    .trim()
    .replace(/,$/, '');
  edits.replace(property, dedent(inside, edits.indentUnit));
}

/**
 * What the code does with a result that the rewrite can't follow: read another field of it
 * (`hint`), or pass it on as it is (`passedOn`).
 */
type ResultNote = 'hint' | 'passedOn';

/**
 * The result of a rewritten API call. `depth` is how many `.data` the 0.x code read to reach what
 * the call now resolves with: two for `client.query()`, one for `client.mutate()` and the server
 * client. Those are dropped where that is all the code reads; anything else gets a TODO.
 */
function apiResult(call: CallExpression, depth: number, edits: FileEdits): void {
  const notes = new Set<ResultNote>();
  const checkGuard = followResult(call, depth, edits, notes);
  // The hint says what the passed-on note says, and what else to replace: one of them is enough.
  if (notes.has('hint')) edits.todo(call, resultHint(depth));
  else if (notes.has('passedOn')) edits.todo(call, passedOn(depth));
  if (checkGuard) noteIfUnguarded(call, edits, UNGUARDED);
}

/** Rewrites the reads of the result, and notes the rest. Returns whether to check that something catches the call. */
function followResult(
  call: CallExpression,
  depth: number,
  edits: FileEdits,
  notes: Set<ResultNote>,
): boolean {
  const { node: value, isAwaited } = awaited(call);
  const consumer = value.getParent();
  if (!consumer) return false;

  if (Node.isExpressionStatement(consumer) || Node.isVoidExpression(consumer)) return true;

  // const res = await call;  const { data } = await call;
  if (isAwaited && Node.isVariableDeclaration(consumer) && consumer.getInitializer() === value) {
    if (consumer.getTypeNode()) notes.add('hint');
    else bound(consumer.getNameNode(), depth, edits, notes);
    return true;
  }

  // (await call).data.data
  if (
    isAwaited &&
    Node.isPropertyAccessExpression(consumer) &&
    consumer.getExpression() === value
  ) {
    read(value, depth, () => edits.render(value), edits, notes);
    return true;
  }

  // call.then((res) => …)
  if (
    !isAwaited &&
    Node.isPropertyAccessExpression(consumer) &&
    consumer.getExpression() === value &&
    consumer.getName() === 'then'
  ) {
    const then = consumer.getParent();
    const callback = Node.isCallExpression(then) ? then.getArguments()[0] : undefined;
    if (callback && (Node.isArrowFunction(callback) || Node.isFunctionExpression(callback))) {
      const [parameter] = callback.getParameters();
      if (parameter?.getTypeNode()) notes.add('hint');
      else if (parameter) bound(parameter.getNameNode(), depth, edits, notes);
    } else {
      notes.add('passedOn');
    }
    return true;
  }

  notes.add('passedOn');
  return isAwaited;
}

/** A name the result goes into: `res`, or `{ data }`, which takes one `.data` off. */
function bound(name: BindingName, levels: number, edits: FileEdits, notes: Set<ResultNote>): void {
  if (Node.isIdentifier(name)) {
    for (const reference of referencesTo(name))
      read(reference, levels, () => reference.getText(), edits, notes);
    return;
  }
  const elements = Node.isObjectBindingPattern(name) ? name.getElements() : [];
  const [only] = elements;
  const local = only?.getNameNode();
  const source = only && (only.getPropertyNameNode() ?? local)?.getText();
  if (
    elements.length === 1 &&
    source === 'data' &&
    !only.getInitializer() &&
    !only.getDotDotDotToken() &&
    Node.isIdentifier(local)
  ) {
    edits.replace(name, local.getText());
    if (levels > 1) {
      for (const reference of referencesTo(local))
        read(reference, levels - 1, () => reference.getText(), edits, notes);
    }
    return;
  }
  notes.add('hint');
}

/** One place that reads the result: `res.data?.data` becomes `res`. */
function read(
  node: Node,
  levels: number,
  text: () => string,
  edits: FileEdits,
  notes: Set<ResultNote>,
): void {
  let current = node;
  let optional = false;
  for (let level = 0; level < levels; level++) {
    let holder = current;
    for (
      let parent = holder.getParent();
      parent && (Node.isNonNullExpression(parent) || Node.isParenthesizedExpression(parent));
      parent = holder.getParent()
    ) {
      holder = parent;
    }
    const access = holder.getParent();
    if (!Node.isPropertyAccessExpression(access) || access.getExpression() !== holder) {
      notes.add('passedOn');
      return;
    }
    if (access.getName() !== 'data') {
      notes.add('hint');
      return;
    }
    optional ||= access.hasQuestionDotToken();
    current = access;
  }
  dropProperty(edits, current.asKindOrThrow(SyntaxKind.PropertyAccessExpression), text(), optional);
}
