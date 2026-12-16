import { ErrorCode } from './errors';
import type { Logger } from './logger';

/**
 * Configuration for the Core SDK.
 */
export interface CoreSDKConfig {
  /** The target window to communicate with (e.g., iframe.contentWindow) */
  target?: Window;
  /** The origin of the target (e.g., "https://example.com") */
  targetOrigin?: string;
  /**
   * Client only, used when `targetOrigin` is not set: the origins the host may have. An entry
   * with a scheme is one exact origin (`https://pages.sitecorecloud.io`); an entry without one is
   * a domain with all its subdomains (`sitecorecloud.io`). The origin of the host that answers
   * the handshake becomes the target origin. Default: `SITECORE_ORIGINS`, the production Sitecore
   * domains.
   */
  allowedOrigins?: readonly string[];
  /** The origin of the current window (usually window.location.origin) */
  selfOrigin: string;
  /**
   * How long to wait for an answer, in milliseconds (default: 30000): for each request, and for
   * a client's handshake with its host.
   */
  timeout?: number;
  /**
   * `true` logs everything, including the payload of every message. `false`, the default, logs
   * warnings and errors only.
   */
  debug?: boolean;
  /** Receives core's log lines instead of `console`. The `debug` switch still applies. */
  logger?: Logger;
}

/**
 * Name and version of the SDK on one side of the connection, sent in the handshake.
 */
export interface SdkInfo {
  /** For example `client` or `host-sdk` */
  name: string;
  /** For example `1.0.0` */
  version: string;
}

/**
 * What the other side reported in its handshake.
 */
export interface PeerInfo {
  /** Handshake protocol of the other side: 1 when it sent none (SDKs from before handshake v2) */
  protocol: number;
  /** The other side's SDK, when it sent it */
  sdk?: SdkInfo;
  /**
   * Sent by hosts only: the wire actions this host supports, named without `:query` or
   * `:mutation`. A key with both a query and a mutation lists the mutation as `<key>:mutation`
   * (`pages.context` and `pages.context:mutation`). Empty for clients and for hosts that sent
   * none, which is every host on protocol 1.
   */
  capabilities: string[];
}

/**
 * Configuration for the handshake process.
 */
export interface HandshakeConfig {
  /** Indicates whether this is the host or client side */
  type: 'host' | 'client';
  /** The origin of the target (e.g., "https://example.com") */
  targetOrigin?: string;
  /** The origin of the current window (usually window.location.origin) */
  selfOrigin: string;
  /** Version of the SDK for compatibility checking */
  version: string;
  /**
   * Handshake protocol this side speaks, usually {@link PROTOCOL_VERSION}. Sent only when set,
   * so the other side counts an SDK that leaves it unset as protocol 1.
   */
  protocol?: number;
  /** This side's SDK name and version, sent in the handshake when set */
  sdk?: SdkInfo;
  /** Host only: the wire actions it supports (see {@link PeerInfo.capabilities}), sent in the handshake response when set */
  capabilities?: string[];
}

/**
 * Base message interface for all message types.
 */
export interface BaseMessage {
  /** Unique identifier for the message */
  id: string;
  /** Message type ("request", "response", "event", or "handshake") */
  type: 'request' | 'response' | 'event' | 'handshake';
  /** Timestamp when the message was created */
  timestamp: number;
  /** Source identifier for the message */
  source?: string;
}

/**
 * Handshake message sent to initiate or respond to a handshake.
 */
export interface HandshakeMessage extends BaseMessage {
  /** Message type is always "handshake" */
  type: 'handshake';
  /** The handshake event (e.g., "handshake:init") */
  event: string;
  /** Type of handshake (request or response) */
  handshakeType: 'request' | 'response';
  /** Type of SDK (host or client) */
  sdkType: 'host' | 'client';
  /** Version of the SDK for compatibility checking */
  version: string;
  /** Handshake protocol of the sender. Missing means protocol 1. */
  protocol?: number;
  /** The sender's SDK name and version */
  sdk?: SdkInfo;
}

/**
 * Handshake response message sent by the host to the client.
 */
export interface HandshakeResponseMessage extends HandshakeMessage {
  /** Handshake type is always response for this message */
  handshakeType: 'response';
  /** Indicates whether the handshake was successful */
  success: boolean;
  /** The wire actions the host supports (see {@link PeerInfo.capabilities}) */
  capabilities?: string[];
  /** Error information if the handshake failed */
  error?: {
    /** Error code */
    code: string;
    /** Error message */
    message: string;
  };
}

/**
 * Request message sent to perform an action.
 */
export interface RequestMessage<T = unknown> extends BaseMessage {
  /** Message type is always "request" */
  type: 'request';
  /**
   * The action to perform, by its wire name. The client SDK names actions in two ways:
   *
   * - `client.query(key)` and `client.mutate(key)` send the key with a suffix, `<key>:query` or
   *   `<key>:mutation`: `application.context:query`, `pages.reloadCanvas:mutation`.
   * - A direct method sends its action without a suffix: `pages.getValue`, `pages.setValue`,
   *   `pages.getPageHTML`, `pages.closeApp`, `host.logout`, `host.openProfile`,
   *   `host.navigateTo.externalUrl`, `host.request` (`client.fetch()`) and
   *   `host.setNavbarItems` (the `navbarItems` option).
   *
   * These are the names client 0.x sends too. Hosts on host-sdk 2.x accept both forms, because
   * core's request router looks up a handler for the action as sent, then for the action
   * without its `:query` or `:mutation` suffix. So a host registers a handler under the key, or under
   * the action of a direct method, and its capabilities use the same names (see
   * {@link PeerInfo.capabilities}). The names don't change: hosts and apps that are already
   * deployed depend on them.
   */
  action: string;
  /** Optional payload data for the request */
  payload?: T;
}

/**
 * Response message sent in reply to a request.
 */
export interface ResponseMessage<T = unknown> extends BaseMessage {
  /** Message type is always "response" */
  type: 'response';
  /** Indicates whether the request was successful */
  success: boolean;
  /** Response data if the request was successful */
  data?: T;
  /** Error information if the request failed */
  error?: {
    /** Error code */
    code: ErrorCode;
    /** Error message */
    message: string;
    /** What the developer can do about the error */
    suggestion?: string;
    /** The action the error belongs to */
    action?: string;
    /** Optional additional details about the error */
    details?: unknown;
  };
}

/**
 * Event message sent to notify about an event.
 */
export interface EventMessage<T = unknown> extends BaseMessage {
  /** Message type is always "event" */
  type: 'event';
  /** The event name */
  event: string;
  /** Optional payload data for the event */
  payload?: T;
}

/**
 * Union type of all possible message types.
 */
export type Message = RequestMessage | ResponseMessage | EventMessage | HandshakeMessage;
