# Releasing

## Background

This repo publishes `@sitecore-marketplace-sdk/core`, `client` and `api` from `main`, and `core`, `client`, `xmc` and `ai` 0.x from `release/0.x`, to npm with [changesets](https://github.com/changesets/changesets). It has **release lines**: `main` carries the next major version, and a `release/<N>.x` branch keeps an older major alive for fixes after its successor ships.

This page is for maintainers. It covers how each line publishes, the checks that keep the lines apart, and the steps to open a line, ship a major and close a line. Contributors only need [Release lines in CONTRIBUTING.md](CONTRIBUTING.md#release-lines).

## Release lines

The lines from the 0.x cut onward. Until `release/0.x` is cut, `main` is the only line and publishes to `latest`.

| Line | Carries | Takes | npm dist-tag |
| --- | --- | --- | --- |
| `main` | The next major, 1.x | All new work | `next` while `main` is in changesets pre mode; `latest` from the 1.0 release |
| `release/0.x` | `core` and `client` 0.x, and the final `xmc` and `ai` 0.x releases | Security fixes, and compatibility fixes that Sitecore hosts need from 0.x | `latest` until 1.0 ships. After that, `latest-0` for `core` and `client`; `xmc` and `ai` keep `latest`, as they have no 1.x. |

The tag is `latest-0` rather than `v0` or `0.x` because npm rejects dist-tags that read as a version range.

### What gets published before 1.0

Between the cut and 1.0, the two lines publish like this. The versions are examples.

| Line | Versions | npm dist-tag | Git tag and GitHub release |
| --- | --- | --- | --- |
| `release/0.x` | `core` 0.6.1, `client` 0.5.3, `xmc` 0.6.x, `ai` 0.2.x: patch and minor releases | `latest` | `@sitecore-marketplace-sdk/core@0.6.1`; a normal release |
| `main` | `core`, `client` and `api` 1.0.0-next.0, 1.0.0-next.1, …, moving together as a changesets `fixed` group on `main`. `api` starts at 1.0.0-next.0 when it is added and shares the group's number from its next release. | `next`. `api` also has `latest` on its newest prerelease, as it has no stable version yet. | `@sitecore-marketplace-sdk/core@1.0.0-next.0`; marked as a prerelease |

So `npm i @sitecore-marketplace-sdk/client` keeps installing 0.x, and `@sitecore-marketplace-sdk/client@next` installs the v1 preview. `xmc` and `ai` only publish from `release/0.x`.

## How a release happens

The same four steps on every line:

1. A pull request with a changeset merges. The Release workflow opens or updates the line's Version Packages pull request: `Version Packages` on `main` (`Version Packages (next)` in pre mode), `Version Packages (release/0.x)` on the maintenance line.
2. Merging the Version Packages pull request bumps the versions and writes the changelogs. It does not publish.
3. A maintainer runs the release workflow for that line. It publishes the new versions with the line's dist-tag and creates the GitHub releases.
4. Check the dist-tags of every published package, for example `npm view @sitecore-marketplace-sdk/core dist-tags`.

If a dist-tag points at the wrong version, move it back first: `npm dist-tag add @sitecore-marketplace-sdk/core@<version> <tag>`. Apps that install without a version get whatever `latest` points at.

## What CI enforces

These checks keep a change on the line it belongs to, and keep idle lines healthy:

| Check | Runs on | Fails when |
| --- | --- | --- |
| Release line check, in CI (`scripts/check-release-line.mjs`) | Every pull request, and pushes to `main` and `release/**` | On `main`, without the `release:ga` label: a pull request takes `main` out of pre mode, or adds a major changeset while `main` is not in pre mode. Also on `main`: a pull request merges while a maintenance line exists for `main`'s current major (`release/0.x` while `main` is on 0.x) and `main` is not in pre mode yet. On `release/<N>.x`: a package version leaves N.x, a changeset asks for a major bump, `.changeset/pre.json` exists, or a peer range between the packages no longer includes the version the pending changesets produce (`client` 0.6.0 while `xmc` expects `^0.5.0`). On every pull request: `baseBranch` in `.changeset/config.json` doesn't name the target branch. |
| Changeset check, in the unit tests | Every pull request | A changed package has no changeset, compared with the pull request's target branch. Version Packages pull requests (branch `changeset-release/*`) are skipped. |
| Release lines workflow (`release-lines.yml`) | Mondays, each `release/<N>.x` branch | CI (tests and the pnpm audit) or CodeQL fails on a maintenance line. The workflow opens an issue named `release/<N>.x is failing`, or comments on the open one. A failing push to the line is reported the same way. |

Dependabot raises security updates for the default branch only. On a maintenance line, the weekly pnpm audit is the alert: fix the finding with a pull request into that line.

## Fixes on a maintenance line

- The fix targets the maintenance line first, with a patch or minor changeset.
- A minor that moves a package out of another package's peer range, such as `client` 0.6.0 while `xmc` and `ai` expect `^0.4.0 || ^0.5.0`, widens that range in the same pull request. Otherwise apps that install both fail to resolve them.
- If the same code exists on `main`, cherry-pick the merged commit into a pull request for `main`. The pull request template asks whether this is needed.
- Fixes move between lines by cherry-pick only. Never merge `main` into a maintenance line, or a maintenance line into `main`.

## Opening a maintenance line: the 0.x cut

`release/0.x` was cut on 8 Dec 2026 at the merge of core 0.6 (#195), before core 0.6.0 was published, so core 0.6.0 and client 0.5.2 are released from `release/0.x`. The steps, in order:

1. A repo admin protects `release/**` like `main`: the same pull request, linear history and required checks (`CI Status`, `Analyze (javascript)`), either by adding `refs/heads/release/**` to the `main` ruleset or with a copy of it. The admin also limits who can create `release/**` branches, and protects the release tags (`@sitecore-marketplace-sdk/*@*`) from deletion and updates.
2. Create `release/0.x` from `main`. The `main` ruleset's linear-history rule rejects a new branch whose history has a merge commit, and `main`'s history has one from 2025 (#2). So an admin adds "Repository admin" to the ruleset's bypass list, creates the branch, and removes the bypass again.
3. In a pull request into `release/0.x`, set `"baseBranch": "release/0.x"` in `.changeset/config.json`. The release line check requires it.
4. In a pull request into `main`, delete the pending changesets, which are released from `release/0.x`, run `pnpm changeset pre enter next`, commit `.changeset/pre.json`, and add `core` and `client` to a `fixed` group in `.changeset/config.json` (`"fixed": [["@sitecore-marketplace-sdk/core", "@sitecore-marketplace-sdk/client"]]`). `api` joins the group in the pull request that adds it. This must be the first pull request merged into `main` after the cut: the release line check holds every other one until it lands.
5. Run the Release lines workflow by hand. It starts CI and CodeQL on `release/0.x`; both must pass.
6. Before the first release from `release/0.x`, check that the release workflow publishes the line you choose, with that line's dist-tag.

## Shipping the next major

At 1.0, in this order:

1. Point `latest-0` at the current 0.x versions: `npm dist-tag add @sitecore-marketplace-sdk/core@<0.x version> latest-0`, and the same for `client`.
2. In a pull request into `main`, run `pnpm changeset pre exit`. Label it `release:ga`, or the release line check fails.
3. Merge the Version Packages pull request and publish `main`. 1.0.0 goes to `latest`.
4. Remove the `next` tag from `core`, `client` and `api` (`npm dist-tag rm @sitecore-marketplace-sdk/core next`, and the same for the others), so `@next` doesn't keep serving an old prerelease.
5. From then on, releases from `release/0.x` publish `core` and `client` to `latest-0`. Their GitHub releases must not be marked as the repo's latest release.

## Closing a maintenance line

When 0.x support ends, on the date announced with 1.0:

1. Ship a last release if fixes are pending.
2. Deprecate the line on npm: `npm deprecate "@sitecore-marketplace-sdk/core@<1.0.0" "<end date and a link to the migration guide>"`, and the same for `client`.
3. Lock the branch with a ruleset, and rename it to `archive/0.x` so the Release lines workflow stops checking it. The tags keep every released version.
