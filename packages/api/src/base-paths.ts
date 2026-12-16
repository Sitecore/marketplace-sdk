/**
 * Where each API lives behind the Edge Platform proxy, keyed by the folder its code is generated
 * into. This is the one place that knows: the generator stamps the path into the types of the API
 * (`ClientOptions.baseUrl`), and the client of the API puts it in front of every request.
 *
 * The content API serves both Preview and Delivery: the same operations, told apart by the
 * Sitecore context ID of the call.
 */
export const basePaths = {
  agent: '/stream/ai-agent-api/',
  authoring: '/v1/authoring',
  content: '/content/api',
  'content-transfer': '/authoring/transfer',
  pages: '/authoring',
  search: '/search',
  sites: '/authoring',
  skills: '/stream/ai-skills-api/',
} as const;
