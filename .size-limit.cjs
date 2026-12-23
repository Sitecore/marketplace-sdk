// What an app adds to its bundle when it imports the client SDK or one entry point of
// @sitecore-marketplace-sdk/api, minified and compressed with brotli, core included. The limits sit a little above the measured
// sizes, so a change that pulls more code into an entry fails the unit-test workflow.
// See packages/api/README.md, "Importing one API".
const dist = 'packages/api/dist';

const apis = {
  agent: 'createAgentClient',
  authoring: 'createAuthoringClient',
  content: 'createContentClient',
  'content-transfer': 'createContentTransferClient',
  pages: 'createPagesClient',
  search: 'createSearchClient',
  sites: 'createSitesClient',
  skills: 'createSkillsClient',
};

// Measured on 2026-12-09, except where noted.
const limits = {
  client: '9.5 kB', // measured 8619 B
  index: '8.6 kB', // measured 8315 B on 2026-12-23
  server: '9.2 kB', // measured 9045 B on 2026-12-23
  agent: '6.7 kB', // measured 6402 B on 2026-12-23
  authoring: '5.2 kB', // measured 4664 B
  content: '5.2 kB', // measured 4667 B
  'content-transfer': '5.3 kB', // measured 4821 B
  pages: '5.6 kB', // measured 5055 B
  search: '5.2 kB', // measured 4655 B
  sites: '6.2 kB', // measured 5603 B
  skills: '5.3 kB', // measured 4768 B
  'sites + hostTransport': '6.6 kB', // measured 6011 B
  'sites + httpTransport': '7.4 kB', // measured 6722 B
};

module.exports = [
  {
    name: 'client: ClientSDK',
    path: 'packages/client/dist/index.esm.js',
    import: '{ ClientSDK }',
    limit: limits.client,
  },
  {
    name: 'api: createAPIClient, every API',
    path: `${dist}/index.esm.js`,
    import: '{ createAPIClient }',
    limit: limits.index,
  },
  {
    name: 'api/server: createAPIServerClient, every API',
    path: `${dist}/server.esm.js`,
    import: '{ createAPIServerClient }',
    limit: limits.server,
  },
  ...Object.entries(apis).map(([name, factory]) => ({
    name: `api/${name}: ${factory}`,
    path: `${dist}/${name}.esm.js`,
    import: `{ ${factory} }`,
    limit: limits[name],
  })),
  {
    name: 'api/sites with hostTransport, in a Sitecore host',
    path: [`${dist}/index.esm.js`, `${dist}/sites.esm.js`],
    import: {
      [`${dist}/index.esm.js`]: '{ hostTransport }',
      [`${dist}/sites.esm.js`]: '{ createSitesClient }',
    },
    limit: limits['sites + hostTransport'],
  },
  {
    name: 'api/sites with httpTransport, on a server',
    path: [`${dist}/server.esm.js`, `${dist}/sites.esm.js`],
    import: {
      [`${dist}/server.esm.js`]: '{ httpTransport }',
      [`${dist}/sites.esm.js`]: '{ createSitesClient }',
    },
    limit: limits['sites + httpTransport'],
  },
];
