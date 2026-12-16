# Versioning in 1.x

From 1.0 on, the Marketplace SDK packages follow [semantic versioning](https://semver.org/). This page says what that means for an app: what a 1.x minor or patch release may change, and what waits for 2.0.

## What is public

The public API of a package is what its `exports` map exposes, the types of those exports, and the messages the SDK exchanges with hosts. Anything else, such as files reached by a deep import, is internal and can change in any release.

## What each kind of release may change

Breaking changes wait for a major release; additions come in minor releases.

| Change | Release |
| --- | --- |
| Removing or renaming an export, an operation or a field | Major only |
| Narrowing what a function accepts, or widening what it returns | Major only |
| Making an optional input required | Major only |
| Changing a value sent between the app and the host | Major only |
| A new export, operation, optional input or response field | Minor |
| A new member of a union or an enum in a response | Minor. A `switch` over such a value needs a `default` branch. |

When an API that the SDK is generated from breaks between two SDK majors, the SDK keeps the break out of its generated code, or holds it for the next major.

## Deprecation

An API that is going away is marked `@deprecated` in a minor release, with the name of its replacement. It is removed no earlier than the next major.

## Experimental APIs

An experimental API is available only from an `/experimental` entry point of its package. It is outside these rules and can change in any release. Stable entry points don't carry `experimental_` names.
