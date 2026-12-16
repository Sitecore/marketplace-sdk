import { Node, SyntaxKind, type Type } from 'ts-morph';
import { isSdkImport, isSdkType } from '../sdk.js';
import type { Transform } from '../transform.js';

/** Fields core 1.0 removed, by the 0.x SDK types that had them, with the field that replaces each. */
const FIELD_RENAMES: Array<{ on: string[]; from: string; to: string }> = [
  { on: ['ApplicationContext', 'ApplicationRuntimeContext'], from: 'resources', to: 'resourceAccess' },
  { on: ['ApplicationContext', 'ApplicationRuntimeContext'], from: 'touchpoints', to: 'extensionPoints' },
  { on: ['ApplicationContext', 'ApplicationRuntimeContext'], from: 'MarketplaceAppTenantId', to: 'marketplaceAppTenantId' },
  { on: ['ApplicationTouchpointContext'], from: 'touchpointId', to: 'extensionPointId' },
];

/** `ErrorCode` members core 1.0 removed. Nothing in the SDK or the Host SDK ever raised them. */
const REMOVED_ERROR_CODES = ['CONNECTION_ERROR', 'SUBSCRIPTION_ERROR', 'HOST_NOT_READY', 'CLIENT_NOT_READY'];

/**
 * The fields core 1.0 removed from the application context.
 *
 * In 0.x these fields still compile after the upgrade, as `any`, through the index signatures of
 * the context types. So this rule goes by the type of the object: `ctx.resources` is renamed only
 * when `ctx` is the SDK's `ApplicationContext`. It needs the 0.x packages to be installed.
 */
export const coreRenames: Transform = {
  name: 'core-renames',
  run(sourceFile, edits) {
    const renameFor = (name: string, objectType: () => Type) => {
      const candidates = FIELD_RENAMES.filter((rename) => rename.from === name);
      if (candidates.length === 0) return undefined;
      const type = objectType();
      return candidates.find((rename) => isSdkType(type, rename.on));
    };

    // ctx.resources, ctx?.touchpoints
    for (const access of sourceFile.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)) {
      const rename = renameFor(access.getName(), () => access.getExpression().getType());
      if (rename) edits.replace(access.getNameNode(), rename.to);
    }

    // ctx['resources']
    for (const access of sourceFile.getDescendantsOfKind(SyntaxKind.ElementAccessExpression)) {
      const argument = access.getArgumentExpression();
      if (!argument || !Node.isStringLiteral(argument)) continue;
      const rename = renameFor(argument.getLiteralValue(), () => access.getExpression().getType());
      if (rename) edits.replace(argument, argument.getText().replace(rename.from, rename.to));
    }

    // const { resources } = ctx  →  const { resourceAccess: resources } = ctx
    for (const element of sourceFile.getDescendantsOfKind(SyntaxKind.BindingElement)) {
      const pattern = element.getParent();
      if (!Node.isObjectBindingPattern(pattern) || element.getDotDotDotToken()) continue;
      const propertyName = element.getPropertyNameNode();
      const name = (propertyName ?? element.getNameNode()).getText();
      const rename = renameFor(name, () => pattern.getType());
      if (!rename) continue;
      if (propertyName) edits.replace(propertyName, rename.to);
      else edits.replace(element.getNameNode(), `${rename.to}: ${name}`);
    }

    // ErrorCode.CONNECTION_ERROR
    for (const access of sourceFile.getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)) {
      if (!REMOVED_ERROR_CODES.includes(access.getName())) continue;
      if (!isSdkImport(access.getExpression(), 'ErrorCode')) continue;
      edits.todo(
        access,
        `ErrorCode.${access.getName()} is removed in 1.0: no SDK version ever raised it. Remove this check.`,
      );
    }
  },
};
