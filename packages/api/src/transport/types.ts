/**
 * What a transport is told about the request it sends.
 */
export interface TransportCall {
  /** The operation the request belongs to, such as `sites.listSites`. */
  operation: string;
  /** How long this call may take, in milliseconds, when the caller set a limit of its own. */
  timeoutMs?: number;
  /** `true` when the caller reads the response as a stream (`parseAs: 'stream'`). */
  stream: boolean;
}

/**
 * How the requests of an API client reach the Sitecore APIs. The package has two:
 * `hostTransport(client)` sends them through the host the app runs in, and
 * `httpTransport(options)` sends them straight to the Edge Platform with the app's own token.
 * Every API client works with either, and the calls look the same.
 */
export interface Transport {
  /**
   * The origin the path of each API is appended to, without a trailing slash.
   */
  readonly baseUrl: string;
  /**
   * Sends one request and resolves with the response, whatever its HTTP status. When no response
   * arrives, it rejects with a `CoreError`: `TIMEOUT` when the time limit of the call ran out.
   */
  send(request: Request, call: TransportCall): Promise<Response>;
}
