import { createClient, createConfig } from '../../shared/src/http';
import { basePaths } from './base-paths';
import { APIError } from './errors';
import type { Transport } from './transport/types';

/**
 * The options of a call an app may set. The rest of what a generated function takes, such as the
 * HTTP client and `fetch`, belongs to the transport. `parseAs` is typed by {@link Method}: only
 * `'stream'` changes what a call resolves with.
 */
type CallOptionKey = 'body' | 'path' | 'query' | 'headers' | 'signal' | 'timeoutMs';

/**
 * The options of a call that go to the generated function, with `parseAs` when it is `'stream'`.
 * Nothing else does, whatever the object holds, so a call made with an untrusted object can't
 * change the base URL, the path or how the response is read.
 */
const forwardedKeys = ['body', 'path', 'query', 'headers', 'signal'] as const;

/**
 * The options of one call: the parameters of the operation (`path`, `query`, `body`), plus
 * `headers`, `signal` and `timeoutMs`, and `parseAs: 'stream'`.
 */
export type CallOptions<TOptions> = Pick<TOptions, Extract<keyof TOptions, CallOptionKey>>;

/** What a call made with `parseAs: 'stream'` resolves with: the body, unread. */
type Stream = ReadableStream<Uint8Array>;

/**
 * What a call made with `raw: true` resolves with: the data, and the response it came in, for
 * its headers and status.
 */
export interface RawResult<TData> {
  data: TData;
  response: Response;
}

// A generated function returns the result of the HTTP client: the data or the error, with the
// request and the response. A method of the API client resolves with the data alone.
type DataOf<TReturn> = Exclude<
  Awaited<TReturn> extends { data: infer TData } ? TData : never,
  undefined
>;

/**
 * One method of an API client. It resolves with the body of the response, or with
 * `{ data, response }` when the call sets `raw: true`, and rejects with an `APIError` when the
 * API answers with an HTTP error status. With `parseAs: 'stream'`, the body is a stream.
 *
 * The plain call comes first, because TypeScript picks the first overload for an argument typed
 * `any`, and again last, because `ReturnType` and `Parameters` read the last one.
 */
type Method<TCall, TData> = object extends TCall
  ? {
      (options?: TCall & { parseAs?: undefined; raw?: false }): Promise<TData>;
      (options: TCall & { parseAs?: undefined; raw: true }): Promise<RawResult<TData>>;
      (options: TCall & { parseAs?: undefined; raw: boolean }): Promise<TData | RawResult<TData>>;
      (options: TCall & { parseAs: 'stream'; raw?: false }): Promise<Stream>;
      (options: TCall & { parseAs: 'stream'; raw: true }): Promise<RawResult<Stream>>;
      (options: TCall & { parseAs: 'stream'; raw: boolean }): Promise<Stream | RawResult<Stream>>;
      (options?: TCall & { parseAs?: undefined; raw?: false }): Promise<TData>;
    }
  : {
      (options: TCall & { parseAs?: undefined; raw?: false }): Promise<TData>;
      (options: TCall & { parseAs?: undefined; raw: true }): Promise<RawResult<TData>>;
      (options: TCall & { parseAs?: undefined; raw: boolean }): Promise<TData | RawResult<TData>>;
      (options: TCall & { parseAs: 'stream'; raw?: false }): Promise<Stream>;
      (options: TCall & { parseAs: 'stream'; raw: true }): Promise<RawResult<Stream>>;
      (options: TCall & { parseAs: 'stream'; raw: boolean }): Promise<Stream | RawResult<Stream>>;
      (options: TCall & { parseAs?: undefined; raw?: false }): Promise<TData>;
    };

/**
 * The client of one API: a method per operation of the generated code. A method takes the
 * parameters of its operation, and the argument is optional when none of them is required.
 */
export type APIClientOf<TOperations> = {
  [TName in keyof TOperations]: TOperations[TName] extends (
    options: infer TOptions,
  ) => infer TReturn
    ? Method<CallOptions<TOptions>, DataOf<TReturn>>
    : never;
};

/** What the HTTP client resolves with: the data of a 2xx response, or the body of any other. */
interface HttpResult {
  data?: unknown;
  error?: unknown;
  response: Response;
}

// Each generated function has its own options type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Operations = Record<string, (options: any) => Promise<HttpResult>>;

/**
 * Creates the client of one API from its generated functions.
 *
 * @param folder - The folder of the API under `src`, which is the key of its base path
 * @param name - The name of the API in operation names, such as `sites` in `sites.listSites`
 * @param operations - The generated functions of the API
 * @param transport - Sends the requests
 */
export function createClientFor<TOperations extends Operations>(
  folder: keyof typeof basePaths,
  name: string,
  operations: TOperations,
  transport: Transport,
): APIClientOf<TOperations> {
  // The HTTP client builds the request: URL, query, headers and body. The transport sends it.
  const client = createClient(createConfig({ baseUrl: transport.baseUrl + basePaths[folder] }));
  const api: Record<string, unknown> = {};

  for (const key of Object.keys(operations)) {
    const operation = `${name}.${key}`;
    api[key] = async (options: Record<string, unknown> = {}) => {
      const { timeoutMs, raw } = options as { timeoutMs?: number; raw?: boolean };
      // Copy only the options of a call. An absent one stays absent: `parseAs: undefined` would
      // replace the default of the HTTP client.
      const parameters: Record<string, unknown> = {};
      for (const name of forwardedKeys) {
        if (options[name] !== undefined) parameters[name] = options[name];
      }
      if (options.parseAs === 'stream') parameters.parseAs = 'stream';
      const { data, error, response } = await operations[key]({
        ...parameters,
        client,
        fetch: (request: Request) =>
          transport.send(request, {
            operation,
            timeoutMs,
            stream: parameters.parseAs === 'stream',
          }),
      });
      // An HTTP error status is a failure of the call, never a value.
      if (!response.ok) throw new APIError(operation, response, error);
      return raw ? { data, response } : data;
    };
  }

  return api as APIClientOf<TOperations>;
}
