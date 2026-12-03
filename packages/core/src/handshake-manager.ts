import { EventEmitter } from './event-emitter';
import { CoreError, ErrorCode } from './errors';
import { HandshakeMessage, HandshakeResponseMessage, PeerInfo, SdkInfo } from './types';
import { CoreLogger, createCoreLogger } from './logger';

const HANDSHAKE_INIT_EVENT = 'handshake:init';
const HANDSHAKE_RESPONSE_EVENT = 'handshake:response';
const RETRY_DELAY = 2000; // 2 seconds between retries
const MAX_RETRIES = 5;

export interface HandshakeManagerConfig {
  type: 'host' | 'client';
  targetOrigin?: string;
  selfOrigin: string;
  version: string;
  timeout?: number;
  /** Sent in the handshake only when set */
  protocol?: number;
  /** Sent in the handshake only when set */
  sdk?: SdkInfo;
  /** Host only: sent in the handshake response only when set */
  capabilities?: string[];
  logger?: CoreLogger;
  /** Called with what the other side sent, each time a handshake completes */
  onComplete?: (peer: PeerInfo) => void;
}

/**
 * HandshakeManager handles the handshake process between host and client applications.
 * It abstracts the complexity of establishing a secure connection between the two sides.
 */
export class HandshakeManager {
  private eventEmitter = new EventEmitter();
  private handshakeComplete = false;
  private retryCount = 0;
  private retryTimeout: NodeJS.Timeout | null = null;
  private pendingInitMessage: HandshakeMessage | null = null;
  private logger: CoreLogger;

  constructor(private config: HandshakeManagerConfig) {
    this.logger = config.logger ?? createCoreLogger();
  }

  /**
   * Initializes the handshake process for the client side.
   * This method sends a handshake initialization message and waits for a response.
   * 
   * @returns A promise that resolves when the handshake is complete.
   */
  public async initializeClient(sendMessage: (message: HandshakeMessage) => void): Promise<void> {
    if (this.handshakeComplete) {
      return;
    }

    return new Promise<void>((resolve, reject) => {
      const initTimeout = setTimeout(() => {
        if (!this.handshakeComplete && this.retryCount < MAX_RETRIES) {
          this.retryCount++;
          this.logger.debug(`[client SDK] Handshake timeout, retrying (${this.retryCount}/${MAX_RETRIES})...`);
          this.retryTimeout = setTimeout(() => {
            this.initializeClient(sendMessage).then(resolve).catch(reject);
          }, RETRY_DELAY);
        } else if (!this.handshakeComplete) {
          reject(new CoreError(ErrorCode.TIMEOUT, '[client SDK] Handshake timed out after maximum retries'));
        }
      }, RETRY_DELAY);

      // Listen for handshake response
      const unsubscribe = this.eventEmitter.on(HANDSHAKE_RESPONSE_EVENT, () => {
        clearTimeout(initTimeout);
        if (this.retryTimeout) {
          clearTimeout(this.retryTimeout);
          this.retryTimeout = null;
        }
        this.handshakeComplete = true;
        unsubscribe();
        resolve();
      });

      // Send handshake init message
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
      
      sendMessage(handshakeMessage);
    });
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
      const first = !this.handshakeComplete;
      this.eventEmitter.emit(HANDSHAKE_RESPONSE_EVENT, message);
      this.handshakeComplete = true;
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
    this.handshakeComplete = false;
    this.retryCount = 0;
    this.pendingInitMessage = null;
    if (this.retryTimeout) {
      clearTimeout(this.retryTimeout);
      this.retryTimeout = null;
    }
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