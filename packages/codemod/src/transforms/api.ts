import {
  BindingName,
  CallExpression,
  ImportDeclaration,
  ImportSpecifier,
  Node,
  SourceFile,
  SyntaxKind,
  ts,
} from 'ts-morph';
import { dedent, spansLines, type FileEdits } from '../edits.js';
import {
  API_PACKAGES,
  awaited,
  chainSuffix,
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

/** The functions of xmc and ai 0.x that create the server client. */
const FACTORIES = ['experimental_createXMCClient', 'experimental_createAIClient'];

/** Exports of xmc and ai 0.x that 1.0 has, with their 1.0 name and the entry point that has it. */
const MOVED: Record<string, { name: string; entry: string }> = {
  ...Object.fromEntries(
    FACTORIES.map((name) => [name, { name: 'createAPIServerClient', entry: SERVER_ENTRY }]),
  ),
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

const notInApi = (name: string) =>
  `${name} is not in @sitecore-marketplace-sdk/api.${REMOVED[name] ? ` ${REMOVED[name]}` : ''}`;
const moduleRemoved = (name: string) =>
  `${name} is removed in 1.0. Create the API client from the client instead: createAPIClient(client) from @sitecore-marketplace-sdk/api.`;

const UNGUARDED =
  'An API call now rejects with an APIError when the API answers with an HTTP error status (0.x resolved with the error). Catch it here or in the caller.';
const EDGE_PLATFORM =
  'The API package no longer reads EDGE_PLATFORM_PROXY_URL. Pass the URL to createAPIServerClient({ baseUrl }).';

/** What the calls of the server client do in 1.0, for code the codemod leaves to you. */
const SERVER_CALLS =
  'resolve with what 0.x had in .data, reject with an APIError when the API answers with an HTTP error status, and preview and live are content';
const FACTORY_KEPT = `The codemod rewrites a server client only where it goes into a variable of this file that is not exported and is used for nothing but calls such as xmc.sites.listSites(…). This one is used otherwise, or outside this file, so it is left as it is: rewrite it, and the code that uses the client, by hand. In 1.0, createAPIServerClient(options) from @sitecore-marketplace-sdk/api/server returns the client itself, without await. Its calls ${SERVER_CALLS}.`;
const FACTORY_PASSED_ON = `createAPIServerClient() returns the client itself, not a promise. Its calls ${SERVER_CALLS}. Check the code that imports it from here.`;
const CLIENT_ELSEWHERE = `This call of a 0.x server client is not rewritten: the client is created elsewhere, in another file or by code the codemod leaves with a TODO. Rewrite the call by hand once the code that creates the client is migrated. In 1.0 the calls ${SERVER_CALLS}.`;
const EXPORT_ALL =
  '@sitecore-marketplace-sdk/api replaces the xmc and ai packages. Export from it the names this file passes on: the type namespaces without experimental_ (Sites, Pages, …), and createAPIServerClient from @sitecore-marketplace-sdk/api/server.';
const COMMONJS_REQUIRE =
  'The codemod does not rewrite CommonJS. @sitecore-marketplace-sdk/api replaces the xmc and ai packages: on a server, require createAPIServerClient from @sitecore-marketplace-sdk/api/server (it returns the client itself, without await); in the browser, createAPIClient from @sitecore-marketplace-sdk/api (createAPIClient(client) replaces the XMC and AI modules).';
const COMMONJS_CALL = 'The codemod does not rewrite CommonJS, so this call is not rewritten.';
const COMMONJS_SERVER_CALL = `The codemod does not rewrite CommonJS, so this call of the server client is not rewritten. In 1.0 the calls ${SERVER_CALLS}.`;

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
 *
 * CommonJS is not rewritten: its API calls and its `require()` of xmc and ai get a TODO.
 */
export const api: Transform = {
  name: 'api',
  run(sourceFile, edits) {
    if (isCommonJs(sourceFile)) commonJs(sourceFile, edits);
    else esModule(sourceFile, edits);

    for (const identifier of sourceFile.getDescendantsOfKind(SyntaxKind.Identifier)) {
      if (identifier.getText() === 'EDGE_PLATFORM_PROXY_URL') edits.todo(identifier, EDGE_PLATFORM);
    }
    for (const literal of sourceFile.getDescendantsOfKind(SyntaxKind.StringLiteral)) {
      if (literal.getLiteralValue() === 'EDGE_PLATFORM_PROXY_URL')
        edits.todo(literal, EDGE_PLATFORM);
    }
  },
};

const byPositionDescending = <T extends Node>(nodes: T[]) =>
  nodes.sort((a, b) => b.getStart() - a.getStart());

/** The calls of the client with an API key, last first: `depth` is how many `.data` 0.x read. */
function browserCalls(sourceFile: SourceFile): Array<{ call: ClientCall; depth: number }> {
  // A key that can be an API key among others is flagged here too; the results rule has the rest.
  const mayCallApi = (call: ClientCall) => isApiCall(call) || !!call.keys?.some(isModuleKey);
  return [
    ...clientCalls(sourceFile, 'query', [], true)
      .filter(mayCallApi)
      .map((call) => ({ call, depth: 2 })),
    ...clientCalls(sourceFile, 'mutate', [], true)
      .filter(mayCallApi)
      .map((call) => ({ call, depth: 1 })),
  ].sort((a, b) => b.call.call.getStart() - a.call.call.getStart());
}

function esModule(sourceFile: SourceFile, edits: FileEdits): void {
  const imports = new ApiImports(sourceFile, edits);
  reExports(sourceFile, edits);
  const hoists = modules(imports, edits);
  serverClientFactories(imports, edits);
  // The names the rewritten code calls createAPIClient and the API client by: none the file has.
  const createApiClient = imports.localName('createAPIClient');
  hoists.forEach((hoist, index) => {
    const before = hoists.slice(0, index).map((other) => other.name);
    hoist.name = freeName(sourceFile, 'api', 'sitecoreAPI', before);
  });

  // An argument of a call can read the result of another call:
  // `client.query('xmc.sites.retrieveSite', { params: { path: { siteId: sites.data!.data![0].id! } } })`.
  // So the reads of every result are rewritten first, and the calls are replaced after them: the
  // replacement of a call takes its arguments with what was rewritten in them.
  const serverCalls = sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression);
  for (const call of byPositionDescending(serverCalls)) {
    const client = serverCallClient(call, imports.factoryCalls);
    if (client === 'rewrite') serverCall(call, edits);
    else if (client === 'flag') edits.todo(call, CLIENT_ELSEWHERE);
  }
  const replacements: Array<() => void> = [];
  for (const { call, depth } of browserCalls(sourceFile)) {
    const replace = browserCall(call, depth, hoists, createApiClient, edits);
    if (replace) {
      replacements.push(replace);
      imports.need('createAPIClient');
    }
  }
  // Inner calls first: an outer call moves its arguments, with the inner call rewritten in them.
  for (const replace of replacements) replace();

  for (const hoist of hoists.filter((candidate) => candidate.used)) {
    const indent = edits.indentAt(hoist.statement.getStart());
    edits.insert(
      hoist.statement.getEnd(),
      `\n${indent}const ${hoist.name} = ${createApiClient}(${hoist.client.getText()});`,
    );
  }
  imports.write();
}

/**
 * A CommonJS file: `.cjs`, or a file that uses `require()` or `module.exports` and has no import
 * or export. The rewrite would need an `import` there.
 */
function isCommonJs(sourceFile: SourceFile): boolean {
  if (/\.cjs$/i.test(sourceFile.getFilePath())) return true;
  const isModule =
    sourceFile.getImportDeclarations().length > 0 ||
    sourceFile.getExportDeclarations().length > 0 ||
    sourceFile.getExportAssignments().length > 0 ||
    sourceFile
      .getStatements()
      .some(
        (statement) =>
          Node.isModifierable(statement) && statement.hasModifier(SyntaxKind.ExportKeyword),
      );
  if (isModule) return false;
  return (
    sourceFile
      .getDescendantsOfKind(SyntaxKind.CallExpression)
      .some((call) => call.getExpression().getText() === 'require') ||
    sourceFile.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression).some((access) => {
      const object = access.getExpression();
      return (
        Node.isIdentifier(object) &&
        (object.getText() === 'exports' ||
          (object.getText() === 'module' && access.getName() === 'exports'))
      );
    })
  );
}

/** CommonJS: each `require()` of xmc or ai and each API call gets a TODO, and nothing is rewritten. */
function commonJs(sourceFile: SourceFile, edits: FileEdits): void {
  for (const call of sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)) {
    const [module] = call.getArguments();
    if (
      call.getExpression().getText() === 'require' &&
      module &&
      Node.isStringLiteral(module) &&
      API_PACKAGES.includes(module.getLiteralValue())
    ) {
      edits.todo(call, COMMONJS_REQUIRE);
    }
  }
  const serverCalls = sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression);
  for (const call of byPositionDescending(serverCalls)) {
    const client = serverApiReceiver(call);
    if (client && isRequiredServerClient(client)) edits.todo(call, COMMONJS_SERVER_CALL);
  }
  for (const { call, depth } of browserCalls(sourceFile)) {
    browserCall(call, depth, [], 'createAPIClient', edits, COMMONJS_CALL);
  }
}

/** The client of `xmc.sites.listSites(…)` in a CommonJS file: its type, or the factory it comes from. */
function isRequiredServerClient(expression: Node): boolean {
  if (isSdkType(expression.getType(), ['experimental_XMC', 'experimental_AI'])) return true;
  if (!Node.isIdentifier(expression)) return false;
  return (expression.getSymbol()?.getDeclarations() ?? []).some((declaration) => {
    const callee = initializerCall(declaration)?.getExpression();
    if (!callee) return false;
    const name = Node.isPropertyAccessExpression(callee) ? callee.getName() : callee.getText();
    return FACTORIES.includes(name);
  });
}

/** The call a variable gets its value from, past `await` and parentheses: `const xmc = await f(config)`. */
function initializerCall(declaration: Node): CallExpression | undefined {
  let initializer = Node.isVariableDeclaration(declaration)
    ? declaration.getInitializer()
    : undefined;
  while (
    initializer &&
    (Node.isAwaitExpression(initializer) || Node.isParenthesizedExpression(initializer))
  ) {
    initializer = initializer.getExpression();
  }
  return initializer && Node.isCallExpression(initializer) ? initializer : undefined;
}

/** How an imported 0.x factory is used in its file. */
interface FactoryUses {
  /** `const xmc = await experimental_createXMCClient(config)`, where `isLocalClient()` holds. */
  bound: CallExpression[];
  /** Other uses of the value: the codemod can't follow the client. */
  unbound: Node[];
  /** Whether the calls in `bound` become `createAPIServerClient(config)`. */
  rewritten: boolean;
}

function factoryUses(specifier: ImportSpecifier): FactoryUses {
  const bound: CallExpression[] = [];
  const unbound: Node[] = [];
  for (const reference of referencesTo(specifier.getAliasNode() ?? specifier.getNameNode())) {
    // `typeof experimental_createXMCClient` in a type: the type of createAPIServerClient in 1.0.
    if (reference.getFirstAncestorByKind(SyntaxKind.TypeQuery)) continue;
    const call = reference.getParent();
    if (Node.isCallExpression(call) && call.getExpression() === reference && isLocalClient(call))
      bound.push(call);
    else unbound.push(reference);
  }
  // With both kinds, the file imports the factory under its 0.x name and its 1.0 name.
  const rewritten =
    unbound.length === 0 ||
    (!specifier.getAliasNode() &&
      !takes(specifier.getSourceFile(), MOVED[specifier.getName()].name));
  return { bound, unbound, rewritten };
}

/**
 * Whether the client of `await experimental_createXMCClient(config)` goes into a variable of this
 * file that is not exported, and every use of the variable is a call such as
 * `xmc.sites.listSites(…)`, which this transform rewrites with the factory. A client that goes
 * anywhere else, other files among them, is left to the person, and so is a call with type
 * arguments, `listSites<false>(…)`, which the methods of 1.0 do not take.
 */
function isLocalClient(call: CallExpression): boolean {
  const { node: value, isAwaited } = awaited(call);
  const declaration = value.getParent();
  if (
    !isAwaited ||
    !Node.isVariableDeclaration(declaration) ||
    declaration.getInitializer() !== value
  )
    return false;
  const name = declaration.getNameNode();
  if (!Node.isIdentifier(name) || declaration.getVariableStatement()?.isExported()) return false;
  return name.findReferencesAsNodes().every((reference) => {
    if (reference === name) return true;
    const use = reference.getParent()?.getParent()?.getParent();
    return (
      reference.getSourceFile() === call.getSourceFile() &&
      Node.isCallExpression(use) &&
      serverApiReceiver(use) === reference &&
      use.getTypeArguments().length === 0
    );
  });
}

/** The first of `name`, `alias`, `alias2`, `alias3`, … that the file does not take. */
function freeName(
  sourceFile: SourceFile,
  name: string,
  alias: string,
  reserved: string[] = [],
): string {
  for (let index = 1; ; index++) {
    const candidate = index === 1 ? name : index === 2 ? alias : `${alias}${index - 1}`;
    if (!reserved.includes(candidate) && !takes(sourceFile, candidate)) return candidate;
  }
}

/** Whether a file declares or uses a name, other than as the name of a member of something. */
function takes(sourceFile: SourceFile, name: string): boolean {
  return sourceFile.getDescendantsOfKind(SyntaxKind.Identifier).some((identifier) => {
    if (identifier.getText() !== name) return false;
    const parent = identifier.getParent();
    const isMemberName =
      (Node.isPropertyAccessExpression(parent) && parent.getNameNode() === identifier) ||
      (Node.isQualifiedName(parent) && parent.getRight() === identifier) ||
      ((Node.isPropertyAssignment(parent) ||
        Node.isPropertySignature(parent) ||
        Node.isPropertyDeclaration(parent) ||
        Node.isMethodDeclaration(parent) ||
        Node.isMethodSignature(parent) ||
        Node.isEnumMember(parent)) &&
        parent.getNameNode() === identifier) ||
      (Node.isBindingElement(parent) && parent.getPropertyNameNode() === identifier) ||
      ((Node.isImportSpecifier(parent) || Node.isExportSpecifier(parent)) &&
        parent.getAliasNode() !== undefined &&
        parent.getNameNode() === identifier);
    return !isMemberName;
  });
}

/**
 * The imports of xmc and ai, which move to the entry points of the API package. Each name is
 * renamed where it is used, and the declarations are written once the calls are rewritten, with
 * what those need.
 */
class ApiImports {
  readonly declarations: ImportDeclaration[];
  /** The factory calls that become `createAPIServerClient(config)`. */
  readonly factoryCalls: CallExpression[] = [];
  private readonly specifiers: Array<{ text: string; entry: string; typeOnly: boolean }> = [];
  /** Factories that stay, imported from the 0.x package, where the codemod can't follow their client. */
  private readonly kept: Array<{ text: string; module: string }> = [];
  /** The exports of the API package the rewritten code calls, with their local names. */
  private readonly needed = new Map<string, string>();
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
          this.notes.push(notInApi(name));
          this.specifiers.push({
            text: specifier.getText().replace(/^type\s+/, ''),
            entry: API_ENTRY,
            typeOnly,
          });
          continue;
        }
        if (FACTORIES.includes(name)) {
          const { bound, unbound, rewritten } = factoryUses(specifier);
          if (rewritten) this.factoryCalls.push(...bound);
          if (unbound.length > 0) {
            this.kept.push({
              text: specifier.getText().replace(/^type\s+/, ''),
              module: declaration.getModuleSpecifierValue(),
            });
            for (const reference of unbound) edits.todo(reference, FACTORY_KEPT);
            if (rewritten && bound.length > 0) {
              this.specifiers.push({ text: moved.name, entry: moved.entry, typeOnly: false });
              for (const call of bound) edits.replace(call.getExpression(), moved.name);
            }
            continue;
          }
        }
        // The 1.0 name is taken in this file: the import gives the 1.0 export the 0.x name.
        const clash = !alias && moved.name !== name && takes(sourceFile, moved.name);
        this.specifiers.push({
          text: alias
            ? `${moved.name} as ${alias}`
            : clash
              ? `${moved.name} as ${name}`
              : moved.name,
          entry: moved.entry,
          typeOnly,
        });
        if (alias || clash || moved.name === name) continue;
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

  /** The places in the file where the 0.x export `exportName` of xmc or ai is used. */
  referencesOf(exportName: string): Node[] {
    return sdkImportSpecifiers(this.sourceFile, API_PACKAGES)
      .filter((specifier) => specifier.getName() === exportName)
      .flatMap((specifier) => referencesTo(specifier.getAliasNode() ?? specifier.getNameNode()));
  }

  /**
   * The name the rewritten code calls an export of the API package by: the local name of its
   * import, or its own name, or `createSitecoreAPIClient` for `createAPIClient` (and then a
   * numbered one) where the file has another `createAPIClient`.
   */
  localName(name: string): string {
    const imported = this.importOf(name);
    if (imported) return (imported.getAliasNode() ?? imported.getNameNode()).getText();
    return freeName(this.sourceFile, name, name.replace('API', 'SitecoreAPI'));
  }

  /** Adds an export of the API package that the rewritten code calls. */
  need(name: string): void {
    if (!this.importOf(name)) this.needed.set(name, this.localName(name));
  }

  private importOf(name: string): ImportSpecifier | undefined {
    return this.sourceFile
      .getImportDeclarations()
      .filter((declaration) => declaration.getModuleSpecifierValue() === API_ENTRY)
      .flatMap((declaration) => declaration.getNamedImports())
      .find((specifier) => specifier.getName() === name && !specifier.isTypeOnly());
  }

  /**
   * Replaces the first declaration with the imports of the API package, and removes the others.
   * Without one, the imports go below the file's last import.
   */
  write(): void {
    const groups = new Map<string, Map<string, boolean>>([
      [
        API_ENTRY,
        new Map(
          [...this.needed].map(([name, local]) => [
            local === name ? name : `${name} as ${local}`,
            false,
          ]),
        ),
      ],
      [SERVER_ENTRY, new Map()],
      ...API_PACKAGES.map((module): [string, Map<string, boolean>] => [module, new Map()]),
    ]);
    for (const { text, entry, typeOnly } of this.specifiers) {
      const group = groups.get(entry)!;
      group.set(text, (group.get(text) ?? true) && typeOnly);
    }
    for (const { text, module } of this.kept) groups.get(module)!.set(text, false);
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
      else this.insertFirst(lines.join('\n'));
    }
  }

  /**
   * Adds the first import of the file: below the directives, such as `'use client'`, which must
   * come first, or below a `#!` line, or else at the top.
   */
  private insertFirst(text: string): void {
    const statements = this.sourceFile.getStatements();
    const isDirective = (statement: Node) =>
      Node.isExpressionStatement(statement) && Node.isStringLiteral(statement.getExpression());
    let directives = 0;
    while (directives < statements.length && isDirective(statements[directives])) directives++;
    const lastDirective = statements[directives - 1];
    if (lastDirective) {
      this.edits.insert(lastDirective.getEnd(), '\n\n' + text);
      return;
    }
    const shebang = /^#![^\n]*\n/.exec(this.sourceFile.getFullText());
    this.edits.insert(shebang ? shebang[0].length : 0, text + '\n\n');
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

/**
 * `export { experimental_Sites } from '@sitecore-marketplace-sdk/xmc'` moves to the API package
 * as the imports do, under the name it gives: `export { Sites as experimental_Sites } from …`.
 * `export * from` gets a TODO: the API package has other names.
 */
function reExports(sourceFile: SourceFile, edits: FileEdits): void {
  for (const declaration of sourceFile.getExportDeclarations()) {
    const module = declaration.getModuleSpecifierValue();
    if (!module || !API_PACKAGES.includes(module)) continue;
    if (declaration.isNamespaceExport()) {
      edits.todo(declaration, EXPORT_ALL);
      continue;
    }
    const groups = new Map<string, string[]>();
    for (const specifier of declaration.getNamedExports()) {
      const name = specifier.getName();
      const exported = specifier.getAliasNode()?.getText() ?? name;
      const moved = MOVED[name];
      let text = specifier.getText().replace(/^type\s+/, '');
      if (moved) text = moved.name === exported ? moved.name : `${moved.name} as ${exported}`;
      if (!moved)
        edits.todo(declaration, MODULES.includes(name) ? moduleRemoved(name) : notInApi(name));
      else if (FACTORIES.includes(name)) edits.todo(declaration, FACTORY_PASSED_ON);
      const entry = moved?.entry ?? API_ENTRY;
      const names = groups.get(entry) ?? [];
      names.push(specifier.isTypeOnly() ? `type ${text}` : text);
      groups.set(entry, names);
    }
    if (groups.size === 0) continue;
    const quote = declaration.getModuleSpecifier()!.getText()[0];
    const semicolon = declaration.getText().endsWith(';') ? ';' : '';
    const keyword = declaration.isTypeOnly() ? 'export type' : 'export';
    edits.replace(
      declaration,
      [...groups]
        .map(
          ([entry, names]) =>
            `${keyword} { ${names.join(', ')} } from ${quote}${entry}${quote}${semicolon}`,
        )
        .join('\n'),
    );
  }
}

/** A `ClientSDK.init()` that registered the modules, whose client the API calls below it can use. */
interface Hoist {
  /** The name of the variable the client goes into */
  client: Node;
  statement: Node;
  used: boolean;
  /** The name of the variable the API client goes into: `api`, where the file has no other `api`. */
  name: string;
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
        edits.todo(reference, moduleRemoved(name));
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
    return statement
      ? { client: consumer.getNameNode(), statement, used: false, name: 'api' }
      : undefined;
  }
  if (
    Node.isBinaryExpression(consumer) &&
    consumer.getOperatorToken().getKind() === SyntaxKind.EqualsToken &&
    Node.isIdentifier(consumer.getLeft()) &&
    Node.isExpressionStatement(consumer.getParent())
  ) {
    return {
      client: consumer.getLeft(),
      statement: consumer.getParentOrThrow(),
      used: false,
      name: 'api',
    };
  }
  return undefined;
}

/**
 * `await experimental_createXMCClient(config)` is `createAPIServerClient(config)`, without the
 * await, where the client goes into a variable of its own.
 */
function serverClientFactories(imports: ApiImports, edits: FileEdits): void {
  for (const call of imports.factoryCalls) {
    let parent = call.getParent();
    while (parent && Node.isParenthesizedExpression(parent)) parent = parent.getParent();
    if (parent && Node.isAwaitExpression(parent)) {
      edits.replace([parent.getStart(), parent.getExpression().getStart()], '');
    }
  }
}

/** The client of `xmc.sites.listSites(…)`: `xmc`, when the call has that shape. */
function serverApiReceiver(call: CallExpression): Node | undefined {
  const callee = call.getExpression();
  if (!Node.isPropertyAccessExpression(callee)) return undefined;
  const api = callee.getExpression();
  if (!Node.isPropertyAccessExpression(api) || !SERVER_APIS.includes(api.getName()))
    return undefined;
  return api.getExpression();
}

/**
 * Whether a call is made on the client that experimental_createXMCClient() or
 * experimental_createAIClient() resolved with. `rewrite` when this file rewrites the factory call
 * the client comes from, with all its calls. `flag` for any other 0.x client: one created in
 * another file or by a factory call that is left as it is, or known only by its type. Such a
 * call is never rewritten, by this run or a later one.
 */
function serverCallClient(
  call: CallExpression,
  factoryCalls: CallExpression[],
): 'rewrite' | 'flag' | undefined {
  const client = serverApiReceiver(call);
  if (!client) return undefined;
  const name = Node.isPropertyAccessExpression(client) ? client.getNameNode() : client;
  if (Node.isIdentifier(name)) {
    const symbol = name.getSymbol();
    const target = symbol?.isAlias() ? symbol.getAliasedSymbol() : symbol;
    for (const declaration of target?.getDeclarations() ?? []) {
      // const xmc = await experimental_createXMCClient(config)
      const factory = initializerCall(declaration);
      const isFactory = (exported: string) =>
        factory !== undefined && isSdkImport(factory.getExpression(), exported, API_PACKAGES);
      if (factory && FACTORIES.some(isFactory))
        return factoryCalls.includes(factory) ? 'rewrite' : 'flag';
      // xmc: experimental_XMC, with the type imported from xmc or ai
      const typeNode = Node.isTyped(declaration) ? declaration.getTypeNode() : undefined;
      const namesClientType = [typeNode, ...(typeNode?.getDescendants() ?? [])].some(
        (node) =>
          node !== undefined &&
          (isSdkImport(node, 'experimental_XMC', API_PACKAGES) ||
            isSdkImport(node, 'experimental_AI', API_PACKAGES)),
      );
      if (namesClientType) return 'flag';
    }
  }
  // With xmc 0.x installed, the type says it.
  return isSdkType(client.getType(), ['experimental_XMC', 'experimental_AI']) ? 'flag' : undefined;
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
 * `client.query('xmc.sites.listSites', { params })`. When the call can be rewritten, rewrites the
 * reads of its result and returns what replaces the call, which needs `createAPIClient`. Calls
 * `notRewritten` are only flagged, with that reason.
 */
function browserCall(
  { call, callee, receiver, key, keys }: ClientCall,
  depth: number,
  hoists: Hoist[],
  createApiClient: string,
  edits: FileEdits,
  notRewritten?: string,
): (() => void) | undefined {
  if (key === undefined) {
    // A key whose type allows several API keys: one call for several operations.
    const example = keys!.filter(isModuleKey).find((candidate) => methodOf(candidate));
    edits.todo(
      call,
      `The key of this call can be one of several API keys, so this call is not rewritten. In 1.0 an API call is a method of the API client, and resolves with what 0.x had in ${dataPath(depth)}: call the method of each key${example ? `, such as createAPIClient(client).${methodOf(example)}(params) for '${example}'` : ''}.`,
    );
    return undefined;
  }
  const [moduleName, apiName, operation, ...more] = key.split('.');
  if (apiName === 'xmapp' && moduleName === 'xmc' && operation && more.length === 0) {
    const target = XMAPP_ON_PAGES.includes(operation) ? 'pages' : 'sites';
    edits.todo(
      call,
      `The xmapp API is removed in 1.0. Use ${target}.${operation} of the API client, the same operation at the same URL: createAPIClient(client).${target}.${operation}(params) resolves with what 0.x had in ${dataPath(depth)}.`,
    );
    return undefined;
  }
  const name = APIS[`${moduleName}.${apiName}`];
  if (!name || !operation || more.length > 0) {
    edits.todo(call, `'${key}' has no method in @sitecore-marketplace-sdk/api.`);
    return undefined;
  }
  const byHand = (reason: string) => {
    edits.todo(
      call,
      `${reason} Rewrite it as createAPIClient(client).${name}.${operation}(params): in 1.0 an API call is a method of the API client, and resolves with what 0.x had in ${dataPath(depth)}.`,
    );
    return undefined;
  };
  if (notRewritten) return byHand(notRewritten);

  const client = Node.isParenthesizedExpression(receiver) ? receiver.getExpression() : receiver;
  // client?.query(…), or ctx?.client.query(…): made when there is a client, undefined without one.
  const optional = callee.hasQuestionDotToken() || ts.isOptionalChain(call.compilerNode);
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
  }

  apiResult(call, depth, edits);
  return () => {
    let params = '';
    if (options && Node.isObjectLiteralExpression(options)) {
      const paramsValue = propertyValue(options, 'params');
      if (
        options
          .getProperties()
          .some(
            (property) =>
              (Node.isPropertyAssignment(property) ||
                Node.isShorthandPropertyAssignment(property)) &&
              KEPT_OPTIONS.includes(property.getName()),
          )
      ) {
        // { params: { path, query }, timeoutMs } is { path, query, timeoutMs } in 1.0.
        if (paramsValue) spreadParams(paramsValue.node, edits);
        params = edits.render(options);
      } else if (paramsValue && Node.isPropertyAssignment(paramsValue.node)) {
        const value = paramsValue.node.getInitializerOrThrow();
        params = outdent(value, edits.render(value), edits);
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
        call.getEnd() <= candidate.statement.getParentOrThrow().getEnd(),
    );
    if (hoist) hoist.used = true;
    const apiClient = hoist ? hoist.name : `${createApiClient}(${client.getText()})`;
    const method = `${apiClient}.${name}.${operation}(${params})`;
    if (!optional) {
      edits.replace(call, method);
      return;
    }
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
  };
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
  const items = value.getProperties();
  if (items.length === 0) {
    edits.removeListItem(property);
    return;
  }
  // After the last item: its comma, which goes, and comments, which stay.
  const last = items[items.length - 1];
  const text = edits.sourceFile.getFullText();
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    ts.LanguageVariant.Standard,
    text.slice(last.getEnd(), value.getEnd() - 1),
  );
  let after = '';
  let lineComment = false;
  for (let kind = scanner.scan(); kind !== ts.SyntaxKind.EndOfFileToken; kind = scanner.scan()) {
    if (kind === ts.SyntaxKind.CommaToken) continue;
    after += scanner.getTokenText();
    if (kind === ts.SyntaxKind.SingleLineCommentTrivia) lineComment = true;
    else if (kind === ts.SyntaxKind.MultiLineCommentTrivia) lineComment = false;
  }
  const inside = (edits.renderRange(value.getStart() + 1, last.getEnd()) + after).trim();
  // A `//` comment takes the rest of its line: what follows the params goes on a line of its own.
  const lineEnds = /^[ \t]*\r?\n/.test(text.slice(property.getEnd()));
  const newline = lineComment && !lineEnds ? `\n${edits.indentAt(property.getStart())}` : '';
  edits.replace(property, outdent(value, inside, edits) + newline);
}

/**
 * The text of `node`, one level of indentation less. Where a string or a template in it spans
 * lines, the indentation of those lines is part of its value: the text stays as it is.
 */
function outdent(node: Node, text: string, edits: FileEdits): string {
  return spansLines(node) ? text : dedent(text, edits.indentUnit);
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
    read(value, depth, edits, notes);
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
    for (const reference of referencesTo(name)) read(reference, levels, edits, notes);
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
      for (const reference of referencesTo(local)) read(reference, levels - 1, edits, notes);
    }
    return;
  }
  notes.add('hint');
}

/**
 * One place that reads the result: `res.data?.data` becomes `res`. Only the `.data` after the
 * result goes, so the result itself can be a call that is rewritten too.
 */
function read(node: Node, levels: number, edits: FileEdits, notes: Set<ResultNote>): void {
  let current = node;
  let first: Node | undefined;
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
    first ??= holder;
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
  const access = current.asKindOrThrow(SyntaxKind.PropertyAccessExpression);
  // `res!.data` and `(res).data` lose the `!` and the parentheses with the `.data`.
  if (first === node)
    edits.replace([node.getEnd(), access.getEnd()], chainSuffix(access, optional));
  else dropProperty(edits, access, node.getText(), optional);
}
