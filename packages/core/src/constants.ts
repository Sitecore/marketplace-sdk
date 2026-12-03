/**
 * The handshake protocol this version of core can speak. Protocol 2 adds the SDK versions and
 * the host's capabilities to the handshake. SDKs that send no protocol count as protocol 1.
 */
export const PROTOCOL_VERSION = 2;

/**
 * @deprecated Use AllowedExtensionPoints instead
 */
export enum AllowedTouchpoints {
  standalone = 'standalone',
  xmcFullscreen = 'xmc:fullscreen',
  xmcPagesContextPanel = 'xmc:pages:contextpanel',
  xmcPagesCustomField = 'xmc:pages:customfield',
  xmcDashboardBlocks = 'xmc:dashboardblocks',
}

/**
 * Allowed extension points for Sitecore Marketplace applications.
 * This enum defines the valid extension points where applications can be embedded.
 */
export enum AllowedExtensionPoints {
  standalone = 'standalone',
  xmcFullscreen = 'xmc:fullscreen',
  xmcPagesContextPanel = 'xmc:pages:contextpanel',
  xmcPagesCustomField = 'xmc:pages:customfield',
  xmcDashboardBlocks = 'xmc:dashboardblocks',
}
