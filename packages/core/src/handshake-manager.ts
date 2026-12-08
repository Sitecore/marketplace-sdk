import { CoreError, ErrorCode } from './errors';
import { HandshakeMessage, HandshakeResponseMessage, PeerInfo, SdkInfo } from './types';
import { createLogger, type Logger } from './logger';

const HANDSHAKE_INIT_EVENT = 'handshake:init';
const HANDSHAKE_RESPONSE_EVENT = 'handshake:response';
/**
 * How often a client sends its init again while no host has answered: a host that mounts after
 * the app has started misses the first one. Clients have always used this interval.
 */
const RETRY_INTERVAL = 4000;
/** How long a client waits for an answer when no `timeout` is configured. */
const DEFAULT_HANDSHAKE_TIMEOUT = 30000;

export interface HandshakeManagerConfig {
  type: 'host' | 'client';
  targetOrigin?: string;
  selfOrigin: string;
  version: string;
  /** Client only: how long to wait for the host's answer, in milliseconds (default: 30000) */
  timeout?: number;
  /** Sent in the handshake only when set */
  protocol?: number;
  /** Sent in the handshake only when set */
  sdk?: SdkInfo;
  /** Host only: sent in the handshake response only when set */
  capabilities?: string[];
  logger?: Logger;
  /** Called with what the other side sent, each time a handshake completes */
  onComplete?: (peer: PeerInfo) => void;
}

/**
 * HandshakeManager handles the handshake process between host and client applications.
 * It abstracts the complexity of establishing a secure connection between the two sides.
 */
export class HandshakeManager {
  private handshakeComplete = false;
  /** The client's handshake in progress: one promise, however many inits it takes. */
  private pending: {
    promise: Promise<void>;
    resolve: () => void;
    reject: (error: Error) => void;
    stop: () => void;
  } | null = null;
  private pendingInitMessage: HandshakeMessage | null = null;
  /** IDs of the inits this client has sent. A host echoes the ID of the init it answers. */
  private sentInitIds = new Set<string>();
  private logger: Logger;

  constructor(private config: HandshakeManagerConfig) {
    this.logger = config.logger ?? createLogger();
  }

  /**
   * Starts the handshake of the client side: sends an init, sends it again every few seconds
   * while no host has answered, and gives up when the configured `timeout` has passed.
   *
   * @returns A promise that resolves when the host has answered. It rejects with
   * `HANDSHAKE_FAILED` when no host answers in time or the host refuses, and with the error
   * passed to {@link cancel}.
   */
  public initializeClient(sendMessage: (message: HandshakeMessage) => void): Promise<void> {
    if (this.handshakeComplete) return Promise.resolve();
    // A second call joins the handshake in progress.
    if (this.pending) return this.pending.promise;

    const timeoutMs = this.config.timeout ?? DEFAULT_HANDSHAKE_TIMEOUT;
    let resolve!: () => void;
    let reject!: (error: Error) => void;
    const promise = new Promise<void>((res, rej) => {
      resolve = res;
      reject = rej;
    });

    const send = () => {
      const handshakeMessage: HandshakeMessage = {
        id: this.generateId(),
        type: 'handshake',
        event: HANDSHAKE_INIT_EVENT,
        handshakeType: 'request',
        sdkType: this.config.type,
        version: this.config.version,
        ...this.ownFields(),
        timestamp: Date.now(),
      };
      this.sentInitIds.add(handshakeMessage.id);
      try {
        sendMessage(handshakeMessage);
      } catch (error) {
        this.fail(error as Error);
      }
    };

    const retry = setInterval(() => {
      this.logger.debug('[client SDK] No answer to the handshake yet, sending it again...');
      send();
    }, RETRY_INTERVAL);
    const deadline = setTimeout(() => this.fail(CoreError.handshakeFailed({ timeoutMs })), timeoutMs);
    this.pending = {
      promise,
      resolve,
      reject,
      stop: () => {
        clearInterval(retry);
        clearTimeout(deadline);
      },
    };

    send();
    return promise;
  }

  /**
   * Stops a client handshake in progress: no more inits are sent, and the promise of
   * {@link initializeClient} rejects with `error`. Does nothing when no handshake is in progress.
   */
  public cancel(error: Error): void {
    this.fail(error);
  }

  private succeed(): void {
    const pending = this.pending;
    this.pending = null;
    pending?.stop();
    pending?.resolve();
  }

  private fail(error: Error): void {
    const pending = this.pending;
    this.pending = null;
    // A failed handshake stays failed: an answer that arrives later, to an init of this attempt,
    // must not connect a client whose connect() has already rejected.
    this.sentInitIds.clear();
    pending?.stop();
    pending?.reject(error);
  }

  /**
   * Initializes the handshake process for the host side.
   * This method listens for handshake initialization messages from the client.
   */
  public initializeHost(): void {
    // The host just needs to be ready to receive handshake messages
    // It doesn't proactively send anything
    this.logger.debug('[host SDK] Host handshake manager initialized, waiting for client handshake...');
  }

  /**
   * Handles an incoming handshake message.
   * If it's an initialization message from the client, it will either respond or store it for later.
   * If it's a response message from the host, it will complete the handshake.
   * 
   * @param message The received handshake message
   * @param sendResponse Function to send a response back (optional, if not provided will buffer the message)
   */
  public handleHandshakeMessage(
    message: HandshakeMessage | HandshakeResponseMessage,
    sendResponse?: (message: HandshakeResponseMessage) => void
  ): void {
    if (message.type !== 'handshake') {
      return;
    }

    // Client received a handshake response from host
    if (this.config.type === 'client' && message.handshakeType === 'response') {
      this.logger.debug('[client SDK] Received handshake response:', message);
      // Every host echoes the ID of the init it answers. A response with another ID answers
      // someone else's init: a second client in this window, or the page that was here before a
      // reload.
      if (!this.sentInitIds.has(message.id)) {
        this.logger.debug('[client SDK] Ignoring a handshake response to an init this client did not send');
        return;
      }
      const response = message as HandshakeResponseMessage;
      if (response.success === false) {
        // A host that refuses won't change its answer: stop asking.
        this.fail(HandshakeManager.refusal(response));
        return;
      }
      const first = !this.handshakeComplete;
      this.handshakeComplete = true;
      this.succeed();
      if (first) this.config.onComplete?.(HandshakeManager.peerFrom(message));
      return;
    }

    // Host received a handshake init from client
    if (this.config.type === 'host' && message.handshakeType === 'request' && message.event === HANDSHAKE_INIT_EVENT) {
      this.logger.debug('[host SDK] Received handshake init:', message);
      
      if (sendResponse) {
        // We can respond immediately
        sendResponse(this.responseTo(message));
        this.handshakeComplete = true;
        this.config.onComplete?.(HandshakeManager.peerFrom(message));
      } else {
        // Store the message for later
        this.logger.debug('[host SDK] Buffering handshake init message until iframe is ready');
        this.pendingInitMessage = message;
      }
    }
  }

  /**
   * Checks if there's a pending handshake init message that was received 
   * before the target was ready.
   */
  public hasPendingInitMessage(): boolean {
    return this.pendingInitMessage !== null;
  }

  /**
   * Processes any pending handshake init message that was received before
   * the target was ready.
   * 
   * @param sendResponse Function to send a response
   * @returns True if a pending message was processed, false otherwise
   */
  public processPendingInitMessage(
    sendResponse: (message: HandshakeResponseMessage) => void
  ): boolean {
    if (!this.pendingInitMessage) {
      return false;
    }

    this.logger.debug('[host SDK] Processing buffered handshake init message');
    const message = this.pendingInitMessage;
    this.pendingInitMessage = null;

    sendResponse(this.responseTo(message));
    this.handshakeComplete = true;
    this.config.onComplete?.(HandshakeManager.peerFrom(message));
    return true;
  }

  /** The host's response to a handshake init. */
  private responseTo(message: HandshakeMessage): HandshakeResponseMessage {
    return {
      id: message.id,
      type: 'handshake',
      event: HANDSHAKE_RESPONSE_EVENT,
      handshakeType: 'response',
      sdkType: this.config.type,
      success: true,
      version: this.config.version,
      ...this.ownFields(),
      ...(this.config.capabilities ? { capabilities: [...this.config.capabilities] } : {}),
      timestamp: Date.now(),
    };
  }

  /** The handshake v2 fields this side was configured with. Unset fields are not sent. */
  private ownFields(): Pick<HandshakeMessage, 'protocol' | 'sdk'> {
    const { protocol, sdk } = this.config;
    return {
      ...(protocol !== undefined ? { protocol } : {}),
      ...(sdk ? { sdk: { name: sdk.name, version: sdk.version } } : {}),
    };
  }

  /** The error a client gets when the host answers its init with `success: false`. */
  private static refusal(response: HandshakeResponseMessage): CoreError {
    const reason = typeof response.error?.message === 'string' ? response.error.message : 'no reason given';
    return CoreError.handshakeFailed({ reason });
  }

  /** What the other side sent. Malformed fields are ignored, and a missing protocol means 1. */
  private static peerFrom(message: HandshakeMessage | HandshakeResponseMessage): PeerInfo {
    const protocol = typeof message.protocol === 'number' ? message.protocol : 1;
    const sdk = message.sdk;
    const hasSdk = !!sdk && typeof sdk.name === 'string' && typeof sdk.version === 'string';
    const raw = message.handshakeType === 'response' ? (message as HandshakeResponseMessage).capabilities : undefined;
    const capabilities = Array.isArray(raw) ? raw.filter((c): c is string => typeof c === 'string') : [];
    return hasSdk ? { protocol, sdk: { name: sdk.name, version: sdk.version }, capabilities } : { protocol, capabilities };
  }

  /**
   * Checks if the handshake has been completed.
   * 
   * @returns True if the handshake is complete, false otherwise.
   */
  public isHandshakeComplete(): boolean {
    return this.handshakeComplete;
  }

  /**
   * Resets the handshake state, allowing for a new handshake.
   */
  public reset(): void {
    this.fail(new CoreError(ErrorCode.NOT_CONNECTED, 'The handshake was reset'));
    this.handshakeComplete = false;
    this.pendingInitMessage = null;
    this.sentInitIds.clear();
  }

  /**
   * Generates a unique ID for handshake messages.
   * 
   * @returns A unique ID string.
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2, 11);
  }
}