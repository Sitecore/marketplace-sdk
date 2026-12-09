import { Node, SyntaxKind } from 'ts-morph';
import type { Transform } from '../transform.js';

const GLOBAL_NAME = 'sitecore_marketplace__clientSdk';

/** Error messages of 0.x that apps compared with. 1.0 words them differently. */
const OLD_MESSAGES = ['Request timed out', 'method is not implemented'];
const COMPARING_METHODS = ['includes', 'startsWith', 'endsWith', 'indexOf', 'match', 'search', 'test'];

/**
 * What the codemod can find but not fix: the `window` global, top-bar icons that are DOM
 * elements, and code that compares error messages.
 */
export const flags: Transform = {
  name: 'flags',
  run(sourceFile, edits) {
    // window.sitecore_marketplace__clientSdk, window['…'], (window as any).…
    const globalHint = `window.${GLOBAL_NAME} is no longer set. Keep the ClientSDK instance yourself and pass it to the code that needs it.`;
    for (const identifier of sourceFile.getDescendantsOfKind(SyntaxKind.Identifier)) {
      if (identifier.getText() === GLOBAL_NAME) edits.todo(identifier, globalHint);
    }
    for (const literal of sourceFile.getDescendantsOfKind(SyntaxKind.StringLiteral)) {
      if (literal.getLiteralValue() === GLOBAL_NAME) edits.todo(literal, globalHint);
    }

    // navbarItems: { menu: [{ icon: element }] }
    for (const property of sourceFile.getDescendantsOfKind(SyntaxKind.PropertyAssignment)) {
      if (property.getName() !== 'icon' || !isNavbarItem(property)) continue;
      const type = property.getInitializerOrThrow().getType();
      if (type.isString() || type.isStringLiteral() || type.isTemplateLiteral()) continue;
      edits.todo(
        property,
        'A top-bar icon must be a string (an icon URL or name) in 1.0: a DOM element can\'t be sent to the host.',
      );
    }

    // error.message === 'Request timed out'
    const messageHint =
      'Error messages changed in 1.0: they name the action and the timeout. Compare error.code with an ErrorCode instead.';
    const literals = [
      ...sourceFile.getDescendantsOfKind(SyntaxKind.StringLiteral),
      ...sourceFile.getDescendantsOfKind(SyntaxKind.NoSubstitutionTemplateLiteral),
      ...sourceFile.getDescendantsOfKind(SyntaxKind.RegularExpressionLiteral),
    ];
    for (const literal of literals) {
      const text = Node.isRegularExpressionLiteral(literal) ? literal.getText() : literal.getLiteralValue();
      if (!OLD_MESSAGES.some((message) => text.includes(message))) continue;
      const parent = literal.getParent();
      const isCompared =
        Node.isRegularExpressionLiteral(literal) ||
        Node.isCaseClause(parent) ||
        (Node.isBinaryExpression(parent) && /^[!=]==?$/.test(parent.getOperatorToken().getText())) ||
        (Node.isCallExpression(parent) &&
          Node.isPropertyAccessExpression(parent.getExpression()) &&
          COMPARING_METHODS.includes(parent.getExpressionIfKindOrThrow(SyntaxKind.PropertyAccessExpression).getName()));
      if (isCompared) edits.todo(literal, messageHint);
    }
  },
};

/**
 * Whether an object literal's property belongs to the top-bar items of an app: the value of a
 * `navbarItems` option, or an object that is passed as one.
 */
function isNavbarItem(property: Node): boolean {
  // The outermost object literal the property sits in.
  let outer: Node | undefined;
  for (let node: Node | undefined = property; node; node = node.getParent()) {
    if (Node.isObjectLiteralExpression(node)) outer = node;
    if (Node.isPropertyAssignment(node) && node.getName() === 'navbarItems') return true;
    if (Node.isStatement(node)) break;
  }
  if (!outer) return false;

  const typeName = (node: Node) => node.getType().getSymbol()?.getName() ?? node.getType().getAliasSymbol()?.getName();
  const contextual = outer.asKind(SyntaxKind.ObjectLiteralExpression)?.getContextualType();
  if (contextual && ['NavbarItemsProps', 'NavBarItem'].includes(contextual.getSymbol()?.getName() ?? '')) return true;

  // const items = { … }, used somewhere as `navbarItems: items` or `navbarItems`.
  const declaration = outer.getParent();
  if (!declaration || !Node.isVariableDeclaration(declaration)) return false;
  if (['NavbarItemsProps', 'NavBarItem'].includes(typeName(declaration) ?? '')) return true;
  const name = declaration.getNameNode();
  if (!Node.isIdentifier(name)) return false;
  return name.findReferencesAsNodes().some((reference) => {
    const parent = reference.getParent();
    if (!parent) return false;
    if (Node.isPropertyAssignment(parent)) return parent.getName() === 'navbarItems' && parent.getInitializer() === reference;
    return Node.isShorthandPropertyAssignment(parent) && parent.getName() === 'navbarItems';
  });
}
