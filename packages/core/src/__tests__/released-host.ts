/**
 * Harness for the contract tests: the host side of a *released* core, as a deployed Host SDK
 * bundles it, talking to the client under test.
 *
 * Each window only sees what the other posts, one message per task and as a structured clone, as
 * with `postMessage`. The released core listens on its own window object, so the two sides can't
 * reach each other any other way.
 */

export const HOST_ORIGIN = 'https://pages.sitecorecloud.io';
export const APP_ORIGIN = 'https://app.example.com';

/** A message as it crosses between the windows. */
export type Wire = Record<string, any>;

/** The part of a released core's `CoreSDK` that a Host SDK uses. */
export interface ReleasedCore {
  initialize(config: Record<string, unknown>): void;
  setTarget(target: Window): void;
  onRequest(action: string, handler: (payload: any) => unknown): void;
  on(event: string, handler: (payload: any) => void): () => void;
  emit(event: string, payload: unknown): void;
  request(action: string, payload?: unknown): Promise<unknown>;
  destroy(): void;
  /** Core 0.6 and later. */
  getPeer?: () => unknown;
  /** Core 0.6 and later. */
  onHandshake?: (handler: (peer: unknown) => void) => () => void;
}

export type ReleasedCoreClass = new (config: any) => ReleasedCore;

/** What a Host SDK passes to `initialize` on top of the fields every core takes. */
export interface HostHandshake {
  protocol?: number;
  sdk?: { name: string; version: string };
  capabilities?: string[];
}

export interface ReleasedHost {
  /** The released core, in host mode. `undefined` until `start()`. */
  host: ReleasedCore;
  /** What the app passes as `target`: it posts to the host's window. */
  target: Window;
  /** Creates the host's core. It listens, but has no iframe window to answer yet. */
  start(): ReleasedCore;
  /** Gives the host the iframe's window, as a Host SDK does once the iframe exists. */
  attach(): void;
  /** Everything the app posted to the host. */
  toHost: Wire[];
  /** Everything the host posted to the app. */
  toApp: Wire[];
  /** Stops the delivery of messages and destroys the host's core. */
  close(): void;
}

/**
 * Sets up the host side. Nothing runs until `start()`; `attach()` then lets the host answer.
 * Messages for the app are dispatched on the global `window`, where the client under test listens.
 */
export function releasedHost(HostCore: ReleasedCoreClass, handshake: HostHandshake = {}): ReleasedHost {
  const appWindow = window;
  const hostWindow = new EventTarget();
  let open = true;

  const deliver = (target: EventTarget, data: Wire, origin: string) =>
    setTimeout(() => {
      if (open) target.dispatchEvent(new MessageEvent('message', { data: structuredClone(data), origin }));
    }, 0);

  const pair: ReleasedHost = {
    host: undefined as unknown as ReleasedCore,
    toHost: [],
    toApp: [],
    target: {
      postMessage: (message: Wire) => {
        pair.toHost.push(structuredClone(message));
        deliver(hostWindow, message, APP_ORIGIN);
      },
    } as unknown as Window,
    start() {
      // A released core adds its listener to the global `window` when it is constructed: give it
      // the host's window for that moment.
      const scope = globalThis as { window: unknown };
      scope.window = hostWindow;
      try {
        pair.host = new HostCore({ targetOrigin: APP_ORIGIN, selfOrigin: HOST_ORIGIN });
      } finally {
        scope.window = appWindow;
      }
      pair.host.initialize({
        type: 'host',
        targetOrigin: APP_ORIGIN,
        selfOrigin: HOST_ORIGIN,
        version: '1',
        ...handshake,
      });
      return pair.host;
    },
    attach() {
      pair.host.setTarget({
        postMessage: (message: Wire, targetOrigin: string) => {
          // A host posts to the app's origin only.
          if (new URL(targetOrigin).origin !== APP_ORIGIN) {
            throw new Error(`The host posted to ${targetOrigin}, not to the app's origin`);
          }
          pair.toApp.push(structuredClone(message));
          deliver(appWindow, message, HOST_ORIGIN);
        },
      } as unknown as Window);
    },
    close() {
      open = false;
      pair.host?.destroy();
    },
  };
  return pair;
}

/** Lets the messages in flight arrive, and their answers. */
export const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
