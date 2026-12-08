/**
 * Configuration for an API endpoint used by experimental clients.
 */
export interface ApiConfig {
  baseUrl: string;
  sdk: any;
  name: string;
}

/**
 * Base configuration for experimental client constructors.
 */
export interface ExperimentalClientConfig {
  getAccessToken: () => Promise<string>;
  timeout?: number;
}
