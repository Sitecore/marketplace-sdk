import { CoreSDKConfig, Logger } from '@sitecore-marketplace-sdk/core';
import {
  MutationKey,
  MutationMap,
  NavbarItemsProps,
  QueryKey,
  QueryMap,
  SDKModule,
} from './sdk-types';

/**
 * Options of `client.query()`.
 */
export interface QueryOptions<K extends QueryKey> {
  /** The parameters of the query, when it takes any */
  params?: QueryMap[K]['params'];
  /** How long to wait for the host's answer, in milliseconds, instead of the client's `timeout` */
  timeoutMs?: number;
}

/**
 * Options of `client.mutate()`.
 */
export interface MutationOptions<K extends MutationKey> {
  /** The parameters of the mutation, when it takes any */
  params?: MutationMap[K]['params'];
  /** How long to wait for the host's answer, in milliseconds, instead of the client's `timeout` */
  timeoutMs?: number;
}

/**
 * Options of `client.on()`.
 */
export interface ListenerOptions {
  /** Removes the listener when the signal aborts, like the function `on()` returns */
  signal?: AbortSignal;
}

/**
 * Options of `client.watch()`.
 */
export interface WatchOptions extends ListenerOptions {
  /**
   * Called when the host could not be asked for the current value, for example with
   * `NOT_SUPPORTED` in a host that doesn't have it. Updates the host sends are still delivered.
   * Without it, the failure is logged as a warning.
   */
  onError?: (error: Error) => void;
}

/**
 * ClientSDKConfig is the configuration used by the Client SDK.
 * Instead of exposing a CoreSDK instance, users should provide the
 * configuration needed to initialize CoreSDK internally.
 */
export interface ClientSDKConfig extends CoreSDKConfig {
  /** The origin of the remote endpoint (e.g. client for the host, or host for the client) */
  targetOrigin?: string;
  /** Our own origin – this defaults to the value of window.location.origin */
  selfOrigin: string;
  navbarItems?: NavbarItemsProps;
}

/**
 * What the host reported in the handshake.
 */
export interface HostInfo {
  /**
   * The handshake protocol of the host: 2 for hosts on host-sdk 2.8 or later, which send their
   * version and capabilities; 1 for older hosts, which send neither.
   */
  protocol: number;
  /** The version of the host's SDK, or `undefined` when the host did not send it */
  version: string | undefined;
  /**
   * The actions the host supports, by wire name (see `ClientSDK.supports`). Empty when the host
   * did not send them: an empty list from a protocol-1 host says nothing about what works there.
   */
  capabilities: string[];
}

export type ClientSDKInitConfig = {
  origin?: string;
  target: Window;
  timeout?: number;
  /**
   * `true` logs everything the SDK does, including requests and their answers. `false`, the
   * default, logs warnings and errors only.
   */
  debug?: boolean;
  /** Receives the SDK's log lines instead of `console`. The `debug` switch still applies. */
  logger?: Logger;
  modules?: SDKModule[];
  navbarItems?: NavbarItemsProps;
};

export { UserInfo, ApplicationContext } from '@sitecore-marketplace-sdk/core';

// Errors and URL state types, so apps can type their state and check `details.reason` without a
// direct dependency on core.
export { CoreError, ErrorCode, UrlStateErrorReason, isCoreError } from '@sitecore-marketplace-sdk/core';
export type {
  JsonObject,
  JsonPrimitive,
  JsonValue,
  Logger,
  UrlStateGetResponse,
  UrlStateSetPayload,
  UrlStateSetResponse,
} from '@sitecore-marketplace-sdk/core';
