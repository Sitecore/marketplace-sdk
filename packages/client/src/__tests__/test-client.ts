import { vi } from 'vitest';
import type { PeerInfo } from '@sitecore-marketplace-sdk/core';
import { ClientSDK } from '../client';

/** A promise the test settles by hand, for an answer that is still on its way. */
export function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/**
 * Forgets the client `ClientSDK.init()` created, and stops it, so the next test starts without
 * one.
 */
export function resetInit(): void {
  const scope = ClientSDK as unknown as { initialized?: { client: ClientSDK } };
  scope.initialized?.client.destroy();
  scope.initialized = undefined;
}

/** Lets the promise callbacks that are already queued run. */
export const flush = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/**
 * A client with the host replaced: the test answers its requests through `request`, sends it
 * events with `emit`, and decides with `connected` whether the handshake has completed.
 */
export function testClient(options: { connected?: boolean; peer?: PeerInfo | null } = {}) {
  const client = new ClientSDK({ target: window.parent, origin: 'https://host.app' });
  const core = client['coreSdk'];
  const state = { connected: options.connected ?? true };
  const handlers = new Map<string, Set<(payload: unknown) => void>>();

  vi.spyOn(core, 'getPeer').mockReturnValue(options.peer ?? null);
  vi.spyOn(core, 'isConnected').mockImplementation(() => state.connected);
  const request = vi.spyOn(core, 'request').mockResolvedValue(undefined);
  const on = vi.spyOn(core, 'on').mockImplementation((event, handler) => {
    const entry = handler as (payload: unknown) => void;
    if (!handlers.has(event)) handlers.set(event, new Set());
    handlers.get(event)!.add(entry);
    return () => {
      handlers.get(event)!.delete(entry);
    };
  });
  const send = vi.spyOn(core, 'emit').mockImplementation(() => {});

  return {
    client,
    request,
    on,
    send,
    /** Sends the client an event, as the host does. */
    emit: (event: string, payload: unknown) => {
      for (const handler of [...(handlers.get(event) ?? [])]) handler(payload);
    },
    /** How many listeners the client has on an event. */
    listenerCount: (event: string) => handlers.get(event)?.size ?? 0,
    /** Completes the handshake, as `ClientSDK.init()` does. */
    connect: async () => {
      vi.spyOn(core, 'connect').mockImplementation(async () => {
        state.connected = true;
      });
      await client.connect();
    },
  };
}

/**
 * The window of a host: it records what the client posts, and `answer()` sends the handshake
 * response to the client's last init, from a page of the given origin.
 */
export function hostWindow() {
  const posted: Array<{ message: Record<string, unknown>; targetOrigin: string }> = [];
  const target = {
    postMessage: (message: Record<string, unknown>, targetOrigin: string) => {
      posted.push({ message: structuredClone(message), targetOrigin });
    },
  } as unknown as Window;
  const dispatch = (origin: string, data: Record<string, unknown>) =>
    window.dispatchEvent(
      new MessageEvent('message', {
        origin,
        data: { source: 'sitecore-marketplace-sdk', timestamp: Date.now(), ...data },
      }),
    );
  return {
    target,
    posted,
    inits: () => posted.filter(({ message }) => message.type === 'handshake'),
    requests: () => posted.filter(({ message }) => message.type === 'request'),
    answer(origin: string) {
      const init = posted.filter(({ message }) => message.type === 'handshake').at(-1)!.message;
      dispatch(origin, {
        id: init.id,
        type: 'handshake',
        event: 'handshake:response',
        handshakeType: 'response',
        sdkType: 'host',
        success: true,
        version: '1',
      });
    },
    /** Answers the client's last request with nothing. */
    respond(origin: string) {
      const request = posted.filter(({ message }) => message.type === 'request').at(-1)!.message;
      dispatch(origin, { id: request.id, type: 'response', success: true });
    },
    emit(origin: string, event: string, payload: unknown) {
      dispatch(origin, { id: `event-${posted.length}`, type: 'event', event, payload });
    },
  };
}
