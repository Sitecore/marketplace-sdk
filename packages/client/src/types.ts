import { CoreSDKConfig, Logger } from '@sitecore-marketplace-sdk/core';
import {
  MutationKey,
  MutationMap,
  NavbarItemsProps,
  QueryKey,
  QueryMap,
  SDKModule,
  SubscribeKey,
  SubscribeMap,
} from './sdk-types';

export type QueryStatus = 'idle' | 'loading' | 'error' | 'success';

export interface BaseQueryOptions<TData = unknown, TError extends Error = Error, TParams = {}> {
  /** Whether to subscribe to updates for this query */
  subscribe?: boolean;
  /** Called when the query successfully completes */
  onSuccess?: (data: TData) => void;
  /** Called when the query encounters an error */
  onError?: (error: TError) => void;
  /** Additional parameters for the query; always includes headers, query and body */
  params?: TParams;
  /** Custom timeout in milliseconds */
  timeoutMs?: number;
}

export interface QueryOptions<K extends QueryKey>
  extends BaseQueryOptions<QueryMap[K]['response'], Error, QueryMap[K]['params']> {}

export interface BaseQueryResult<TData = unknown, TError extends Error = Error> {
  /** The current data value */
  data: TData | undefined;
  /** The current error if any */
  error: TError | undefined;
  /** The current status of the query */
  status: QueryStatus;
  /** Whether the query is currently loading */
  isLoading: boolean;
  /** Whether the query has errored */
  isError: boolean;
  /** Whether the query was successful */
  isSuccess: boolean;
  /** Function to manually trigger a refetch */
  refetch: () => Promise<BaseQueryResult<TData, TError>>;
  /** Function to unsubscribe if subscribed */
  unsubscribe?: () => void;
}

export interface QueryResult<K extends QueryKey>
  extends BaseQueryResult<QueryMap[K]['response'], Error> {}

export interface StateQueryResult<TData = unknown, TError extends Error = Error>
  extends BaseQueryResult<TData, TError> {}

export interface BaseMutationOptions<TData = unknown, TError extends Error = Error, TParams = {}> {
  /** Called when the mutation successfully completes */
  onSuccess?: (data: TData) => void;
  /** Called when the mutation encounters an error */
  onError?: (error: TError) => void;
  /** Additional parameters for the mutation */
  params?: TParams;
  /** Custom timeout in milliseconds */
  timeoutMs?: number;
}

export interface MutationOptions<K extends MutationKey>
  extends BaseMutationOptions<MutationMap[K]['response'], Error, MutationMap[K]['params']> {}

/**
 * Options for subscribing to events
 */
export interface SubscribeOptions<K extends SubscribeKey> {
  /** Called when data is received for the subscription */
  onData: (data: SubscribeMap[K]['data']) => void;
  /** Called when the subscription encounters an error */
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
  /** Events that the SDK can listen for */
  events?: {
    onRouteUpdate?: (route: string) => void;
    onPageContextUpdate?: (data: any) => void;
  };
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
  events?: ClientSDKConfig['events'];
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
