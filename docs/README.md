# Sitecore Marketplace SDK Documentation

Welcome to the Sitecore Marketplace SDK documentation. This SDK provides tools for building applications that integrate with Sitecore's marketplace platform.

## 📚 SDK Packages

### Core SDK

The foundation package providing core functionality and types.

- [Core SDK Documentation](./core-sdk/README.md)

### Client SDK

React-based SDK for building client-side marketplace applications.

- [Client SDK Documentation](./client/README.md)

### API Package

Type-safe interfaces for the Sitecore APIs a Marketplace app can call. In v1 it replaces the `xmc` and `ai` packages.

- [API Package README](../packages/api/README.md)
- The reference for `xmc` and `ai` 0.x, including the `experimental_XMC` server client, is on the [`release/0.x` branch](https://github.com/Sitecore/marketplace-sdk/tree/release/0.x/docs).

## 🎯 Use Cases

- **Client-Side Apps**: Use Client SDK for React applications
- **Server-Side Apps**: On 0.x, use `experimental_XMC` from the `xmc` package for Node.js and serverless functions; its reference is on the `release/0.x` branch
- **Microservices**: Direct API access for service-to-service communication
- **Build Scripts**: Content deployment and automation scripts
