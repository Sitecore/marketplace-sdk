import { CoreError, ErrorCode, defaultSuggestion, isCoreError } from './errors';
import { EventEmitter } from './event-emitter';
import { HandshakeManager } from './handshake-manager';
import {
  Message,
  RequestMessage,
  ResponseMessage,
  EventMessage,
  HandshakeMessage,
  HandshakeResponseMessage,
  CoreSDKConfig,
  HandshakeConfig,
  PeerInfo,
} from './types';
import { createLogger, type Logger } from './logger';
import { SITECORE_ORIGINS, isAllowedOrigin, isSecureOrigin } from './allowed-origins';
import { URL_STATE_ACTION } from './url-state';
import { createUuid } from './uuid';

const DEFAULT_TIMEOUT = 30000; // 30 seconds
const REDACTED = '[redacted]';

/**
 * PostMessageBridge handles the communication between host and client applications
 * through the postMessage API. It provides:
 * - Type-safe message passing
 * - Request/response handling with timeouts
 * - Event emission and subscription
 * - Origin validation
 * - Handshake protocol for secure initialization
 */
export class PostMessageBridge {
  private eventEmitter: EventEmitter;
  private handshakeManager: HandshakeManager | null = null;

  /**
   * Stores pending requests with their resolve/reject handlers and timeout references.
   * The type parameter R represents the expected response type for each request.
   */
  private pendingRequests = new Map<
    string,
    {
      resolve: (value: any) => void;
      reject: (error: Error) => void;
      timeout: NodeJS.Timeout;
      /** The action as it was sent, for errors that arrive without one. */
      action: string;
    }
  >();

  // Store request handlers for incoming requests.
  private requestHandlers = new Map<string, (payload: any) => Promise<any> | any>();

  // Store buffered messages received before the target was available, with the window that sent them
  private bufferedMessages: Array<{ message: Message; origin: string; source: MessageEventSource | null }> =
    [];

  /** IDs of `application.urlState` requests in flight, so their responses are redacted in logs too. */
  private urlStateRequestIds = new Set<string>();

  private initialized = false;
  private source = 'sitecore-marketplace-sdk';
  private connected = false;
  private listenerMode = false;
  private sessionId?: string;
  private sdkType: 'host' | 'client' | undefined;
  private logger: Logger;
  /** What the other side sent in the last completed handshake. */
  private peer: PeerInfo | null = null;
  private handshakeListeners = new Set<(peer: PeerInfo) => void>();

  constructor(private config: CoreSDKConfig) {
    this.logger = createLogger(config);
    this.eventEmitter = new EventEmitter(this.logger);
    window.addEventListener('message', this.handleMessage);
    
    // If no target is provided, we're in listener mode
    this.listenerMode = !config.target;
  }

  /**
   * Sets or updates the target window for postMessage communication.
   * This is useful for host applications that need to establish the iframe
   * target after the SDK is already initialized.
   * 
   * @param target - The target window to communicate with (typically iframe.contentWindow)
   */
  public setTarget(target: Window): void {
    if (!target) {
      throw this.formatError(new CoreError(
        ErrorCode.INVALID_REQUEST,
        'Target window cannot be null or undefined'
      ));
    }

    this.config.target = target;
    this.listenerMode = false;

    // Process any pending handshake init messages
    if (this.handshakeManager && this.handshakeManager.hasPendingInitMessage()) {
      this.handshakeManager.processPendingInitMessage((message) => {
        this.postMessage(message);
        this.connected = true;
      });
    }

    // Process the buffered messages that came from the target, including its handshake. Messages
    // from other windows, such as another iframe of the same app, are dropped.
    if (this.bufferedMessages.length > 0) {
      this.logger.debug(`[${this.sdkType} PostMessageBridge] Processing ${this.bufferedMessages.length} buffered messages`);

      // Create a copy of the buffer to iterate over as we'll be clearing it
      const messagesToProcess = [...this.bufferedMessages];
      this.bufferedMessages = [];

      for (const { message, origin, source } of messagesToProcess) {
        if (this.isFromOtherWindow(source)) continue;
        this.processMessage(message, origin);
      }
    }
  }

  /**
   * Prefixes an error's message with the current SDK type (if available).
   * For example, errors will be transformed into "[client SDK] <original error message>".
   * @param error - The error to format.
   * @returns The updated error.
   */
  private formatError(error: Error): Error {
    const sdkTypePrefix = this.sdkType ? `[${this.sdkType} SDK] ` : '[SDK] ';
    // Two callers can get the same error, for example two connect() calls that share a handshake.
    if (!error.message.startsWith(sdkTypePrefix)) error.message = sdkTypePrefix + error.message;
    return error;
  }

  /**
   * Initializes the bridge with basic configuration.
   * This only sets up the event listeners and basic configuration but doesn't perform the handshake yet.
   * 
   * @param handshakeConfig - Configuration for the handshake
   */
  initialize(handshakeConfig: HandshakeConfig): void {
    if (this.initialized) {
      throw this.formatError(CoreError.alreadyInitialized());
    }

    this.sdkType = handshakeConfig.type;
    // A message from this origin would never be accepted: say so now, not after a timeout.
    const targetOrigin = this.config.targetOrigin;
    if (!this.isNullOrEmpty(targetOrigin) && !isSecureOrigin(targetOrigin!)) {
      throw this.formatError(
        new CoreError(
          ErrorCode.INVALID_ORIGIN,
          `"${targetOrigin}" can't be the origin of the other side: it must use https:, or be http://localhost during development`,
          { origin: targetOrigin },
        ),
      );
    }
    this.initialized = true;
    
    // Create the handshake manager
    this.handshakeManager = new HandshakeManager({
      type: handshakeConfig.type,
      targetOrigin: handshakeConfig.targetOrigin,
      selfOrigin: handshakeConfig.selfOrigin,
      version: handshakeConfig.version,
      timeout: this.config.timeout || DEFAULT_TIMEOUT,
      protocol: handshakeConfig.protocol,
      sdk: handshakeConfig.sdk,
      capabilities: handshakeConfig.capabilities,
      logger: this.logger,
      onComplete: (peer) => this.handshakeCompleted(peer),
    });

    // For the host, we just initialize the handshake manager
    if (handshakeConfig.type === 'host') {
      this.handshakeManager.initializeHost();
    }
  }

  /**
   * Connects the bridge by performing the handshake process.
   * For the client, this sends the handshake init message.
   * For the host, the connection is considered complete once a handshake init message is received and responded to.
   * 
   * @returns A promise that resolves when the connection is established.
   */
  async connect(): Promise<void> {
    if (!this.initialized) {
      throw this.formatError(CoreError.notInitialized());
    }

    if (this.connected) {
      return;
    }

    if (!this.handshakeManager) {
      throw this.formatError(new CoreError(
        ErrorCode.INITIALIZATION_ERROR,
        'Handshake manager not initialized'
      ));
    }

    // For the client, we need to send the handshake init message
    if (this.sdkType === 'client') {
      if (this.listenerMode || !this.config.target) {
        throw this.formatError(new CoreError(
          ErrorCode.INVALID_STATE,
          'Cannot connect in listener mode without a target. Set target first.'
        ));
      }

      try {
        await this.handshakeManager.initializeClient((message) => {
          this.postMessage(message);
        });
        this.connected = true;
      } catch (error) {
        throw this.formatError(error as Error);
      }
    }
    
    // For the host, the connection is considered complete when handshakeManager.isHandshakeComplete() is true
    // This happens after a handshake init message is received and responded to
    if (this.sdkType === 'host' && this.handshakeManager.isHandshakeComplete()) {
      this.connected = true;
    }
  }

  /**
   * Sends a request to the other side and waits for a response.
   * @param action - The action to perform
   * @param payload - Optional data to send with the request
   * @returns Promise that resolves with the response data
   */
  async request<T, R>(action: string, payload?: T, options?: { timeoutMs?: number }): Promise<R> {
    this.ensureConnected();

    const timeoutMs = options?.timeoutMs || this.config.timeout || DEFAULT_TIMEOUT;
    const id = this.generateId();
    const message: RequestMessage = {
      id,
      type: 'request',
      action,
      payload,
      timestamp: Date.now(),
    };

    if (action.split(':')[0] === URL_STATE_ACTION) this.urlStateRequestIds.add(id);

    // Log outbound request details.
    this.logger.debug(
      `[${this.sdkType} PostMessageBridge] Outbound Request - Action: ${action}, Message:`,
      this.loggable(message),
    );

    return new Promise<R>((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          this.urlStateRequestIds.delete(id);
          reject(this.formatError(CoreError.timeout({ action, timeoutMs })));
        }
      }, timeoutMs);

      this.pendingRequests.set(id, { resolve, reject, timeout, action });
      this.postMessage(message);
    });
  }

  /**
   * Emits an event to the other side.
   * @param event - Event name
   * @param payload - Data to send with the event
   */
  emit<T>(event: string, payload: T): void {
    this.ensureConnected();

    const message: EventMessage = {
      id: this.generateId(),
      type: 'event',
      event,
      payload,
      timestamp: Date.now(),
    };

    this.postMessage(message);
  }

  /**
   * Subscribes to events from the other side.
   * @param event - Event name to listen for
   * @param handler - Callback to handle the event data
   * @returns Function to unsubscribe from the event
   */
  on<T>(event: string, handler: (data: T) => void): () => void {
    return this.eventEmitter.on(event, handler);
  }

  /**
   * Cleans up all resources used by the bridge.
   * Should be called when the bridge is no longer needed.
   *
   * Requests that still wait for an answer, and a `connect()` that still waits for the host,
   * reject with `NOT_CONNECTED`: nothing can answer them any more.
   */
  destroy(): void {
    window.removeEventListener('message', this.handleMessage);
    this.eventEmitter.clear();
    const destroyed = (action?: string) =>
      new CoreError(ErrorCode.NOT_CONNECTED, 'SDK destroyed', undefined, { action });
    // connect() adds the SDK prefix to the error of a failed handshake itself.
    this.handshakeManager?.cancel(destroyed());
    const pending = [...this.pendingRequests.values()];
    this.pendingRequests.clear();
    for (const { timeout, reject, action } of pending) {
      clearTimeout(timeout);
      reject(this.formatError(destroyed(action)));
    }
    this.urlStateRequestIds.clear();
    this.bufferedMessages = [];
    this.handshakeManager = null;
    this.handshakeListeners.clear();
    this.peer = null;
    this.initialized = false;
    this.connected = false;
  }

  /**
   * What the other side sent in the last completed handshake, or `null` before the first one.
   */
  getPeer(): PeerInfo | null {
    return this.peer;
  }

  /**
   * Calls `handler` each time a handshake completes, with what the other side sent. A host sees
   * one call per handshake it answers, including a new one after the app reloads in its iframe.
   * A client sees one call. Returns a function that removes the handler.
   */
  onHandshake(handler: (peer: PeerInfo) => void): () => void {
    this.handshakeListeners.add(handler);
    return () => {
      this.handshakeListeners.delete(handler);
    };
  }

  private handshakeCompleted(peer: PeerInfo): void {
    this.peer = peer;
    // A client's handshake is complete once the host answers, so its handlers can send requests.
    // connect() sets this too, but only after they have run.
    if (this.sdkType === 'client') this.connected = true;
    for (const handler of [...this.handshakeListeners]) {
      try {
        handler(peer);
      } catch (error) {
        this.logger.error(`[${this.sdkType} PostMessageBridge] Error in handshake handler:`, error);
      }
    }
  }

  /**
   * Handles incoming postMessage events.
   * Validates origin and routes messages to appropriate handlers.
   */
  private handleMessage = (event: MessageEvent): void => {
    const message = event.data as Message;

    // Any window can post anything here, `null` and strings included.
    if (typeof message !== 'object' || message === null) return;

    if (!message.source || message.source !== this.source) {
      // This ensures that the message is from the SDK and not from another source.
      return;
    }

    // Determine the expected origin.
    try {
      const isValidOrigin = this.isValidOrigin(event, message);
      if (!isValidOrigin) {
        const error = this.formatError(CoreError.invalidOrigin(event.origin, this.config.targetOrigin));
        this.logger.warn(error);
        // If the message comes from an unexpected origin, simply ignore it.
        return;
      }
    } catch (error) {
      this.logger.warn(`[${this.sdkType} PostMessageBridge] Error parsing origin:`, error);
      return;
    }
    
    // If we're in listener mode (no target yet), buffer the message for later processing. A
    // handshake is buffered too: until the target is known, it may come from another iframe.
    if (this.listenerMode || !this.config.target) {
      this.bufferedMessages.push({ message, origin: event.origin, source: event.source });
      this.logger.debug(
        `[${this.sdkType} PostMessageBridge] Buffering message in listener mode:`,
        this.loggable(message),
      );
      return;
    }

    // Several iframes of one app share an origin, so the origin alone doesn't say which iframe
    // sent the message.
    if (this.isFromOtherWindow(event.source)) return;

    // Process the message normally if we have a target
    this.processMessage(message, event.origin);
  };

  /**
   * Whether a message came from a window other than the target. A message with no source window
   * (dispatched in the same window) is accepted.
   */
  private isFromOtherWindow(source: MessageEventSource | null): boolean {
    return source !== null && source !== undefined && source !== this.config.target;
  }

  /** The message as logged: `application.urlState` payloads and their responses are redacted. */
  private loggable(message: Message): Message {
    if (message.type === 'request' && message.action.split(':')[0] === URL_STATE_ACTION) {
      return { ...message, payload: REDACTED };
    }
    if (message.type === 'response' && this.urlStateRequestIds.has(message.id)) {
      return { ...message, data: REDACTED };
    }
    return message;
  }

  private isValidOrigin(event: MessageEvent, message: Message): boolean {
    let isValidOrigin: boolean;

    // https: only, also for the Sitecore domains trusted by default. http: passes for a page on
    // this machine, when it is the expected origin.
    if (!isSecureOrigin(event.origin)) return false;

    // A client that was given no origin for its host accepts the handshake of a host on its list
    // of allowed origins: the production Sitecore domains, unless it was given another list.
    if (this.sdkType === 'client' && message.type === 'handshake' && this.isNullOrEmpty(this.config.targetOrigin)) {
      isValidOrigin = isAllowedOrigin(event.origin, this.config.allowedOrigins ?? SITECORE_ORIGINS);
      // Once origin is confirmed, targetOrigin will not be null. Only the target window's
      // handshake sets it: another frame on an allowed domain must not pin its own origin.
      if (isValidOrigin && !this.isFromOtherWindow(event.source)) {
        this.config.targetOrigin = event.origin;
      }
    } else {
      const expectedOrigin = this.config.targetOrigin!;
      const eventOriginUrl = new URL(event.origin);
      const expectedOriginUrl = new URL(expectedOrigin);

      this.logger.debug(
        `[${this.sdkType} PostMessageBridge] Received message:`,
        this.loggable(message),
        `from origin: ${eventOriginUrl.origin}. Expected origin: ${expectedOriginUrl.origin}`,
      );

      isValidOrigin = eventOriginUrl.origin === expectedOriginUrl.origin;
    }

    return isValidOrigin;
  }

  /**
   * Processes a message after origin validation.
   * 
   * @param message - The message to process
   * @param _origin - The origin the message came from, already validated by the caller
   */
  private processMessage(message: Message, _origin: string): void {
    // Handle handshake messages
    if (message.type === 'handshake') {
      if (this.handshakeManager) {
        this.handshakeManager.handleHandshakeMessage(
          message as HandshakeMessage | HandshakeResponseMessage,
          (responseMessage) => {
            this.postMessage(responseMessage);
            this.connected = true;
          }
        );
      }
      return;
    }

    // A client handles nothing until its own handshake is answered.
    if (!this.connected && this.sdkType === 'client') {
      // An event that comes earlier is one the app misses: a warning, without the payload.
      // A request that comes earlier is expected. A host asks the page whether it is connected,
      // and no answer is the answer; with two clients on one page, the question that follows the
      // first client's handshake reaches the second one too.
      if (message.type === 'event') {
        this.logger.warn(
          `[${this.sdkType} PostMessageBridge] Ignoring event "${message.event}", not connected yet`,
        );
      }
      this.logger.debug(
        `[${this.sdkType} PostMessageBridge] Ignoring ${message.type}, not connected yet:`,
        this.loggable(message),
      );
      return;
    }

    switch (message.type) {
      case 'response':
        this.handleResponse(message as ResponseMessage);
        break;
      case 'event':
        this.handleEvent(message as EventMessage);
        break;
      case 'request':
        this.handleRequest(message as RequestMessage);
        break;
      default:
        break;
    }
  }

  /**
   * Handles response messages by resolving their corresponding pending requests.
   */
  private handleResponse(message: ResponseMessage): void {
    // Log inbound response details.
    this.logger.debug(
      `[${this.sdkType} PostMessageBridge] Handling response for message ID: %s`,
      message.id,
      this.loggable(message),
    );

    const pending = this.pendingRequests.get(message.id);
    if (!pending) return;

    const { resolve, reject, timeout, action } = pending;
    clearTimeout(timeout);
    this.pendingRequests.delete(message.id);
    this.urlStateRequestIds.delete(message.id);

    if (message.success) {
      resolve(message.data);
    } else {
      // An error from a side that sends no suggestion or action still gets both: the suggestion
      // of its code, and the action of the request it answers.
      if (message.error) {
        reject(
          this.formatError(
            new CoreError(message.error.code, message.error.message, message.error.details, {
              suggestion: this.stringOrUndefined(message.error.suggestion),
              action: this.stringOrUndefined(message.error.action) ?? action,
            }),
          ),
        );
      } else {
        reject(this.formatError(new CoreError(ErrorCode.UNKNOWN_ERROR, undefined, undefined, { action })));
      }
    }
  }

  /**
   * Handles event messages by emitting them through the event emitter.
   */
  private handleEvent(message: EventMessage): void {
    this.eventEmitter.emit(message.event, message.payload);
  }

  /**
   * Handles incoming request messages by invoking the corresponding registered handler and sending back a response.
   * If no handler is registered, sends an error response.
   * @param message - The received request message.
   */
  private async handleRequest(message: RequestMessage): Promise<void> {
    this.logger.debug(
      `[${this.sdkType} PostMessageBridge] Handling request for action: %s`,
      message.action,
      this.loggable(message),
    );

    if (message.action.split(':')[0] === URL_STATE_ACTION) this.urlStateRequestIds.add(message.id);
    try {
      await this.respond(message);
    } finally {
      this.urlStateRequestIds.delete(message.id);
    }
  }

  /** Runs the request's handler and sends the response. */
  private async respond(message: RequestMessage): Promise<void> {
    const actionWithoutPostfix = message.action.split(':')[0];
    const handler = this.requestHandlers.get(message.action) ?? this.requestHandlers.get(actionWithoutPostfix);
    const catchAllHandler = this.requestHandlers.get('*');
    if (!handler && !catchAllHandler) {
      // No handler registered for this action, send an error response.
      const notFound = CoreError.methodNotFound(message.action);
      const response: ResponseMessage = {
        id: message.id,
        type: 'response',
        success: false,
        error: { code: notFound.code, message: notFound.message, action: message.action },
        timestamp: Date.now(),
      };
      this.postMessage(response);
      return;
    }

    try {
      let result;
      if (handler) {
        result = await handler(message.payload);
      } else if (catchAllHandler) {
        result = await catchAllHandler(message);
      }
      const response: ResponseMessage = {
        id: message.id,
        type: 'response',
        success: true,
        data: result,
        timestamp: Date.now(),
      };
      this.postMessage(response);
    } catch (err: any) {
      const response: ResponseMessage = {
        id: message.id,
        type: 'response',
        success: false,
        error: this.isCoreError(err)
          ? {
              code: err.code,
              message: err.message || 'Error processing request',
              ...this.publicContext(err),
              details: this.publicDetails(err.details),
            }
          : {
              // The error itself stays on this side: it can hold data the other window must not
              // see, such as request headers, and it may not be cloneable.
              code: ErrorCode.EXECUTION_ERROR,
              message: err?.message || 'Error processing request',
            },
        timestamp: Date.now(),
      };
      this.postMessage(response);
    }
  }

  /**
   * Matches CoreErrors from any bundled copy of core, not only this module's class.
   */
  private isCoreError(err: unknown): err is CoreError {
    if (isCoreError(err)) return true;
    // A copy of core from before 1.0 has no brand.
    const candidate = err as Partial<CoreError> | null;
    return (
      candidate?.name === 'CoreError' &&
      Object.values(ErrorCode).includes(candidate.code as ErrorCode)
    );
  }

  /**
   * Only a string `details.reason` crosses to the other window. Other details can hold data it
   * must not see, such as request headers.
   */
  private publicDetails(details: unknown): { reason: string } | undefined {
    const reason = (details as { reason?: unknown } | null)?.reason;
    return typeof reason === 'string' ? { reason } : undefined;
  }

  /**
   * A CoreError's string `suggestion` and `action` cross to the other window. The suggestion every
   * error of its code gets stays here: the other side adds its own.
   */
  private publicContext(err: CoreError): { suggestion?: string; action?: string } {
    const own = this.stringOrUndefined(err.suggestion);
    const suggestion = own === defaultSuggestion(err.code) ? undefined : own;
    const action = this.stringOrUndefined(err.action);
    return {
      ...(suggestion !== undefined ? { suggestion } : {}),
      ...(action !== undefined ? { action } : {}),
    };
  }

  private stringOrUndefined(value: unknown): string | undefined {
    return typeof value === 'string' ? value : undefined;
  }

  /**
   * Sends a message to the other side through postMessage.
   */
  private postMessage(message: Message): void {
    if (this.listenerMode || !this.config.target) {
      throw this.formatError(new CoreError(
        ErrorCode.INVALID_STATE,
        'Cannot send messages in listener mode. Set target first.'
      ));
    }

    // Detailed logging added for tracing sent messages.
    message.source = this.source;
    this.logger.debug(
      `[${this.sdkType} PostMessageBridge] Sending message:`,
      this.loggable(message),
      `to targetOrigin: ${this.config.targetOrigin}`,
    );

    // Only client can be null for targetOrigin
    let targetOrigin : string;
    if(this.isNullOrEmpty(this.config.targetOrigin)){
      targetOrigin = "*";
    }
    else{
      targetOrigin = this.config.targetOrigin!;
    }

    this.config.target.postMessage(message, targetOrigin);
  }

  private isNullOrEmpty(prop: string | undefined): boolean {
    return prop == null || prop === "";
  }

  /**
   * Generates a unique message ID.
   */
  private generateId(): string {
    return createUuid();
  }

  /**
   * Ensures the bridge is initialized and connected before allowing operations.
   * @throws {CoreError} If the bridge is not initialized or connected
   */
  private ensureConnected(): void {
    if (!this.initialized) {
      throw this.formatError(CoreError.notInitialized());
    }
    
    if (this.listenerMode || !this.config.target) {
      throw this.formatError(new CoreError(
        ErrorCode.INVALID_STATE,
        'Cannot perform operations in listener mode. Set target first.'
      ));
    }
    
    if (!this.connected && this.sdkType === 'client') {
      throw this.formatError(new CoreError(
        ErrorCode.NOT_CONNECTED,
        'Bridge is not connected. Call connect() first.'
      ));
    }
  }

  /**
   * Registers a request handler for incoming requests.
   * @param action - The action to register the handler for
   * @param handler - The handler function to register
   */
  public onRequest<T, R>(action: string, handler: (payload: T) => Promise<R> | R): void {
    this.requestHandlers.set(action, handler);
  }

  /**
   * Checks if the bridge is connected.
   * @returns True if the bridge is connected, false otherwise.
   */
  public isConnected(): boolean {
    return this.connected;
  }

  /**
   * Checks if the bridge is in listener mode (no target set).
   * @returns True if in listener mode, false otherwise
   */
  public isInListenerMode(): boolean {
    return this.listenerMode;
  }
}
