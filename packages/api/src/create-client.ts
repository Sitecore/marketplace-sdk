import { createClient, createConfig } from '../../shared/src/http';
import { basePaths } from './base-paths';
import type { Transport } from './transport/types';

/**
 * The options of a call an app may set. The rest of what a generated function takes, such as the
 * HTTP client and `fetch`, belongs to the transport.
 */
type CallOptionKey = 'body' | 'path' | 'query' | 'headers' | 'signal' | 'parseAs' | 'timeoutMs';

/**
 * The options of one call: the parameters of the operation (`path`, `query`, `body`), plus
 * `headers`, `signal`, `parseAs` and `timeoutMs`.
 */
export type CallOptions<TOptions> = Pick<TOptions, Extract<keyof TOptions, CallOptionKey>>;

// A generated function returns the result of the HTTP client: the data or the error, with the
// request and the response.
type DataOf<TReturn> = Exclude<Awaited<TReturn> extends { data: infer TData } ? TData : never, undefined>;
type ErrorOf<TReturn> = Exclude<
  Extract<Awaited<TReturn>, { error: unknown }> extends { error: infer TError } ? TError : never,
  undefined
>;

/** What a call resolves with. */
export type CallResult<TReturn> = Promise<
  ({ data: DataOf<TReturn>; error: undefined } | { data: undefined; error: ErrorOf<TReturn> }) & {
    request: Request;
    response: Response;
  }
>;

/**
 * The client of one API: a method per operation of the generated code. A method takes the
 * parameters of its operation, and the argument is optional when none of them is required.
 */
export type APIClientOf<TOperations> = {
  [TName in keyof TOperations]: TOperations[TName] extends (options: infer TOptions) => infer TReturn
    ? object extends CallOptions<TOptions>
      ? (options?: CallOptions<TOptions>) => CallResult<TReturn>
      : (options: CallOptions<TOptions>) => CallResult<TReturn>
    : never;
};

// Each generated function has its own options type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Operations = Record<string, (options: any) => Promise<unknown>>;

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
    api[key] = (options: { timeoutMs?: number; parseAs?: string } = {}) => {
      const { timeoutMs, ...parameters } = options;
      return operations[key]({
        ...parameters,
        client,
        fetch: (request: Request) =>
          transport.send(request, { operation, timeoutMs, stream: parameters.parseAs === 'stream' }),
      });
    };
  }

  return api as APIClientOf<TOperations>;
}
