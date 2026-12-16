import { ImportSpecifier, Node, SyntaxKind } from 'ts-morph';
import { CLIENT_PACKAGE, sdkImportSpecifiers, sdkNamespaceNames } from '../sdk.js';
import type { Transform } from '../transform.js';

/** Exports with a new name in 1.0. */
const RENAMED: Record<string, string> = {
  // core
  AllowedTouchpoints: 'AllowedExtensionPoints',
  ApplicationTouchpointContext: 'ApplicationExtensionPointContext',
  ApplicationTouchpointMetaContext: 'ApplicationExtensionPointMetaContext',
  Permissions: 'AppPermissions',
  // client
  XmcPagesContextViewHostState: 'PagesHostState',
  XmcPagesContextViewTenantInfo: 'HostTenantInfo',
  XmcPagesContextViewUserInfo: 'HostUserInfo',
};

/** Exports that are gone in 1.0, with what to do instead. */
const REMOVED: Record<string, string> = {
  // client
  QueryResult: 'query() returns the data itself and throws a CoreError on failure.',
  BaseQueryResult: 'query() returns the data itself and throws a CoreError on failure.',
  StateQueryResult: 'query() returns the data itself and throws a CoreError on failure.',
  QueryStatus: 'Keep loading state in the app.',
  BaseQueryOptions: 'Use QueryOptions.',
  BaseMutationOptions: 'Use MutationOptions.',
  SubscribeOptions: 'client.on(event, handler) takes the handler directly.',
  SubscribeMap: 'Use EventMap.',
  SubscribeKey: 'Use EventName.',
  ClientSDKConfig: 'Use ClientSDKInitConfig.',
  AppType: 'HostState is keyed by AllowedExtensionPoints.',
  XmcXmAppsHostState: 'No host answers host.state with that shape. Use HostState.',
  ApplicationMetadata: 'It has no replacement.',
  objectToJsonArrayBuffer: 'It has no replacement.',
  SDKModule:
    'ClientSDK.init() has no modules option: @sitecore-marketplace-sdk/api replaces the xmc and ai modules, and a module of the app sends its requests with client.fetch().',
  // core
  MessageHandler: 'It has no replacement.',
  HandshakeResponse: 'It has no replacement.',
  IframeMetadata: 'It has no replacement.',
  BaseHostSchema: 'It has no replacement.',
  SecurityConfig: 'It has no replacement.',
  PortalSchema: 'It has no replacement.',
  AdditionalData: 'It has no replacement.',
};

/** `HostState<'…'>` arguments of 0.x with a type of their own in 1.0. */
const HOST_STATE_BY_APP_TYPE: Record<string, string> = { 'xmc:pages-contextview': 'PagesHostState' };

/** The identifiers in the file that refer to an import, without the import itself. */
function referencesOf(specifier: ImportSpecifier) {
  const binding = specifier.getAliasNode() ?? specifier.getNameNode();
  if (!Node.isIdentifier(binding)) return [];
  return binding.findReferencesAsNodes().filter(
    (node) => node.getSourceFile() === specifier.getSourceFile() && !node.getFirstAncestorByKind(SyntaxKind.ImportDeclaration),
  );
}

/**
 * Types and enums the SDK renamed or removed. Only names imported from the SDK packages are
 * touched: a `Permissions` type of the app's own stays as it is.
 */
export const typeRenames: Transform = {
  name: 'type-renames',
  run(sourceFile, edits) {
    const specifiers = sdkImportSpecifiers(sourceFile);
    const imported = new Set(specifiers.map((specifier) => specifier.getName()));
    /** What the file imports once the renames below are done. */
    const importedAfter = new Set(specifiers.map((specifier) => RENAMED[specifier.getName()] ?? specifier.getName()));

    for (const specifier of specifiers) {
      const name = specifier.getName();

      if (name in REMOVED) {
        edits.todo(specifier.getImportDeclaration(), `${name} is removed in 1.0. ${REMOVED[name]}`);
        continue;
      }

      if (name === 'HostState' && specifier.getImportDeclaration().getModuleSpecifierValue() === CLIENT_PACKAGE) {
        hostStateArguments(specifier);
        continue;
      }

      const newName = RENAMED[name];
      if (!newName) continue;
      if (specifier.getAliasNode()) {
        // import { Permissions as SdkPermissions }: only the imported name changes.
        edits.replace(specifier.getNameNode(), newName);
        continue;
      }
      for (const reference of referencesOf(specifier)) {
        // A shorthand property keeps its name: { AllowedTouchpoints } → { AllowedTouchpoints: AllowedExtensionPoints }.
        if (Node.isShorthandPropertyAssignment(reference.getParent())) edits.replace(reference, `${name}: ${newName}`);
        else edits.replace(reference, newName);
      }
      if (imported.has(newName)) edits.removeListItem(specifier);
      else edits.replace(specifier.getNameNode(), newName);
    }

    // import * as sdk from '…': sdk.AllowedTouchpoints
    const namespaces = sdkNamespaceNames(sourceFile);
    if (namespaces.length > 0) {
      const members = [
        ...sourceFile.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression).map((node) => ({ node, left: node.getExpression(), right: node.getNameNode() })),
        ...sourceFile.getDescendantsOfKind(SyntaxKind.QualifiedName).map((node) => ({ node, left: node.getLeft(), right: node.getRight() })),
      ];
      for (const { node, left, right } of members) {
        if (!Node.isIdentifier(left) || !namespaces.includes(left.getText())) continue;
        const name = right.getText();
        if (name in RENAMED) edits.replace(right, RENAMED[name]);
        else if (name in REMOVED) edits.todo(node, `${name} is removed in 1.0. ${REMOVED[name]}`);
      }
    }

    /** HostState<'xmc:pages-contextview'> → PagesHostState; other arguments are flagged. */
    function hostStateArguments(specifier: ImportSpecifier) {
      let needsImport: string | undefined;
      for (const reference of referencesOf(specifier)) {
        const typeReference = reference.getParent();
        if (!Node.isTypeReference(typeReference)) continue;
        const [argument] = typeReference.getTypeArguments();
        if (!argument) continue;
        const literal = Node.isLiteralTypeNode(argument) ? argument.getLiteral() : undefined;
        const appType = literal && Node.isStringLiteral(literal) ? literal.getLiteralValue() : undefined;
        const replacement = appType === undefined ? undefined : HOST_STATE_BY_APP_TYPE[appType];
        if (replacement) {
          edits.replace(typeReference, replacement);
          needsImport = replacement;
        } else {
          edits.todo(
            typeReference,
            `HostState no longer takes an app type. Use HostState<AllowedExtensionPoints.…>, or a named type such as PagesHostState.`,
          );
        }
      }
      if (needsImport && !importedAfter.has(needsImport)) {
        edits.insert(specifier.getEnd(), `, ${needsImport}`);
      }
    }
  },
};
