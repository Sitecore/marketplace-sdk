/** Replaced with the `version` in package.json when the package is built or tested. */
declare const __CLIENT_SDK_VERSION__: string;

/** This SDK's name and version, sent to the host in the handshake. */
export const CLIENT_SDK = { name: 'client', version: __CLIENT_SDK_VERSION__ } as const;
