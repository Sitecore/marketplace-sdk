/**
 * What the client does differently for a host on handshake protocol 1: host-sdk 2.7 and earlier.
 *
 * Such a host doesn't say what it supports and has no `NOT_SUPPORTED` error, so the client reads
 * "this host can't do that" from the host's answers. Nothing here runs for a host that reports
 * protocol 2 or later. Delete this file when no deployed host is on protocol 1.
 *
 * One thing such a host can't do is not handled here, because nothing differs by host: it does
 * not keep an event it sent before the app was connected, so the app never gets it. `watch()`
 * asks for the current value after it starts listening, in every host, and that answer is what
 * makes up for the lost event.
 */

import { CoreError, ErrorCode, URL_STATE_ACTION } from '@sitecore-marketplace-sdk/core';

/** `<method> method is not implemented.`: a host method the host app did not supply. */
const METHOD_NOT_IMPLEMENTED = /\bmethod is not implemented\.?$/;

/** What host-sdk 2.7 and earlier throw for `host.request` when the host app supplied no `getAccessToken`. */
const NO_ACCESS_TOKEN = 'Authentication required but getAccessToken method not provided.';

/** The key of an action: `pages.context` for `pages.context:query`. */
const keyOf = (action: string) => action.split(':')[0];

/** The error an app gets for an action a protocol-1 host can't perform. */
export function notSupportedByHost(action: string): CoreError {
  return CoreError.notSupported(
    keyOf(action),
    `This host can't do "${keyOf(action)}": it is turned off there, or the host is older than the feature.`,
  );
}

/**
 * Whether an error from a protocol-1 host means "this host can't do that", not "it broke":
 * - `METHOD_NOT_FOUND`: the host has no handler for the action (host-sdk 2.6.1 and later), or
 *   URL state is off.
 * - `EXECUTION_ERROR` with "<method> method is not implemented.": the host app did not supply
 *   the method behind the action.
 * - For `host.request`, `EXECUTION_ERROR` with "Authentication required but getAccessToken
 *   method not provided.": the host app can't get a token, so the host can't call APIs for apps.
 * - For URL state only, `EXECUTION_ERROR` with "No schema available for key": a host from
 *   before URL state passed the action to a route that doesn't know it.
 */
function isNotSupported(action: string, error: unknown): boolean {
  const { code, message } = (error ?? {}) as Partial<CoreError>;
  if (code === ErrorCode.METHOD_NOT_FOUND) return true;
  if (code !== ErrorCode.EXECUTION_ERROR || typeof message !== 'string') return false;
  if (METHOD_NOT_IMPLEMENTED.test(message)) return true;
  if (keyOf(action) === 'host.request' && message.endsWith(NO_ACCESS_TOKEN)) return true;
  return (
    keyOf(action) === URL_STATE_ACTION &&
    message.includes(`No schema available for key: ${URL_STATE_ACTION}`)
  );
}

/**
 * The error to throw for a failed request to a protocol-1 host: `NOT_SUPPORTED` when the host
 * can't perform the action, otherwise the error as it came.
 */
export function fromProtocol1Host(action: string, error: unknown): unknown {
  return isNotSupported(action, error) ? notSupportedByHost(action) : error;
}

/**
 * Whether a protocol-1 host's answer to a URL state request is a real one. Hosts from before
 * host-sdk 2.6.1 answer an action they don't know with no data instead of an error.
 */
export function isUrlStateAnswer(data: unknown): boolean {
  return data !== null && typeof data === 'object';
}
