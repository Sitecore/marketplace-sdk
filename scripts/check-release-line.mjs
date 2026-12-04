// Checks that a change fits the release line it targets. See RELEASING.md.
//
// main carries the next major:
// - Outside changesets pre mode, a major changeset needs the `release:ga` label: released from main, it
//   would publish the major to `latest`.
// - While a maintenance line exists for main's current major (release/0.x while main is on 0.x), main
//   must enter pre mode before anything else merges, or its releases would compete with that line's.
// - Leaving pre mode needs the `release:ga` label: the next release then publishes the major to `latest`.
//
// release/<N>.x is a maintenance line:
// - Every published package stays on N.x, and no changeset asks for a major bump.
// - The line never enters pre mode.
// - Every peer range between the packages still includes the version the pending changesets produce, so
//   apps that install them together keep resolving.
//
// On every pull request, `baseBranch` in .changeset/config.json must name the target branch.
//
// Environment:
//   RELEASE_LINE   the target branch: the pull request's base, or the pushed branch
//   IS_PR          "true" on pull requests
//   BASE_PRE_MODE  `mode` of .changeset/pre.json on the target branch, or empty (pull requests only)
//   PR_LABELS      comma-separated labels of the pull request (pull requests only)
//
// Files are read by fixed paths or through git with fixed arguments, so no input from the environment
// ever reaches a file path or a command line. Package files are read from the git index.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const GA_LABEL = 'release:ga';
const GA_PACKAGE = '@sitecore-marketplace-sdk/core';
const line = process.env.RELEASE_LINE || '';
const isPullRequest = process.env.IS_PR === 'true';
const basePreMode = process.env.BASE_PRE_MODE || 'none';
const labels = (process.env.PR_LABELS || '').split(',').map((label) => label.trim()).filter(Boolean);
const hasGaLabel = labels.includes(GA_LABEL);

const errors = [];
const fail = (message) => errors.push(message);

const git = (args, input) =>
  execFileSync('git', args, { input, stdio: [input === undefined ? 'ignore' : 'pipe', 'pipe', 'ignore'] });

const headPreMode = () =>
  existsSync('.changeset/pre.json') ? JSON.parse(readFileSync('.changeset/pre.json', 'utf8')).mode : 'none';

// Every workspace package.json, parsed, read from the index with `git cat-file --batch`.
function workspacePackages() {
  const paths = git(['ls-files', '--', 'packages/*/package.json']).toString('utf8').split('\n').filter(Boolean);
  if (paths.length === 0) return [];
  const out = git(['cat-file', '--batch'], paths.map((path) => `:${path}\n`).join(''));
  const packages = [];
  let offset = 0;
  while (offset < out.length) {
    const headerEnd = out.indexOf(10, offset);
    const [, type, size] = out.subarray(offset, headerEnd).toString('utf8').split(' ');
    offset = headerEnd + 1;
    if (type !== 'blob') continue;
    packages.push(JSON.parse(out.subarray(offset, offset + Number(size)).toString('utf8')));
    offset += Number(size) + 1;
  }
  return packages;
}

// Pending changeset entries as { file, name, bump }. No match is not an error.
function pendingBumps() {
  let text;
  try {
    text = git([
      'grep', '--untracked', '-E',
      `^[[:space:]]*["']?[^"':]+["']?[[:space:]]*:[[:space:]]*(major|minor|patch)[[:space:]]*$`,
      '--', '.changeset/*.md',
    ]).toString('utf8');
  } catch {
    return [];
  }
  return text.split('\n').filter(Boolean).map((hit) => {
    const [, file, name, bump] = hit.match(/^([^:]+):\s*["']?([^"':]+?)["']?\s*:\s*(\w+)\s*$/) || [];
    return { file, name, bump };
  }).filter((entry) => entry.name);
}

const parse = (version) => String(version).split('-')[0].split('.').map(Number);
const major = (version) => parse(version)[0];

function bumped(version, bump) {
  const [x, y, z] = parse(version);
  if (bump === 'major') return `${x + 1}.0.0`;
  if (bump === 'minor') return `${x}.${y + 1}.0`;
  return `${x}.${y}.${z + 1}`;
}

// Enough of semver ranges for the ranges these packages use: `*`, exact versions, `^` and `~`, joined
// with `||`. Returns null for a range it can't read, so the check skips it rather than guessing.
function satisfies(version, range) {
  const [x, y, z] = parse(version);
  const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  let readable = true;
  const ok = range.split('||').some((part) => {
    const m = part.trim().match(/^([\^~]?)(\d+)\.(\d+)\.(\d+)$/);
    if (part.trim() === '*' || part.trim() === '') return true;
    if (!m) {
      readable = false;
      return false;
    }
    const low = [Number(m[2]), Number(m[3]), Number(m[4])];
    if (cmp([x, y, z], low) < 0) return false;
    if (m[1] === '') return cmp([x, y, z], low) === 0;
    if (m[1] === '~') return x === low[0] && y === low[1];
    if (low[0] > 0) return x === low[0];
    if (low[1] > 0) return x === 0 && y === low[1];
    return x === 0 && y === 0 && z === low[2];
  });
  return ok || readable ? ok : null;
}

function checkBaseBranch() {
  if (!isPullRequest) return;
  const { baseBranch } = JSON.parse(readFileSync('.changeset/config.json', 'utf8'));
  if (baseBranch !== line) {
    fail(
      `.changeset/config.json has baseBranch "${baseBranch}", but this pull request targets "${line}". ` +
        `Each release line names itself, so changesets compares with the right branch.`,
    );
  }
}

function checkMaintenanceLine(lineMajor) {
  const packages = workspacePackages();
  const published = packages.filter((pkg) => !pkg.private);
  const bumps = pendingBumps();
  for (const pkg of published) {
    if (major(pkg.version) !== lineMajor) {
      fail(`${pkg.name} is ${pkg.version}, but ${line} only publishes ${lineMajor}.x versions.`);
    }
  }
  for (const { file, name, bump } of bumps) {
    if (bump === 'major') {
      fail(`${file} asks for a major bump of ${name}. ${line} takes patch and minor changes only.`);
    }
  }
  if (headPreMode() !== 'none') {
    fail(`.changeset/pre.json exists. ${line} is a maintenance line and never enters pre mode.`);
  }

  // The version each package reaches once the pending changesets are released.
  const order = { patch: 1, minor: 2, major: 3 };
  const next = new Map(packages.map((pkg) => [pkg.name, pkg.version]));
  const strongest = new Map();
  for (const { name, bump } of bumps) {
    if ((order[bump] ?? 0) > (order[strongest.get(name)] ?? 0)) strongest.set(name, bump);
  }
  for (const [name, bump] of strongest) if (next.has(name)) next.set(name, bumped(next.get(name), bump));

  for (const pkg of published) {
    for (const [dep, range] of Object.entries(pkg.peerDependencies ?? {})) {
      if (!next.has(dep) || range.startsWith('workspace:')) continue;
      const result = satisfies(next.get(dep), range);
      if (result === null) {
        console.log(`Skipped ${pkg.name}'s peer range for ${dep} ("${range}"): this check can't read it.`);
      } else if (!result) {
        fail(
          `${pkg.name} has the peer range "${range}" for ${dep}, which doesn't include ${dep} ${next.get(dep)}, ` +
            `the version after the pending changesets. Apps that use both would fail to install. ` +
            `Widen the range in the same pull request, or make the change a patch.`,
        );
      }
    }
  }
  checkBaseBranch();
}

// release/<N>.x branches as fetched, e.g. [0] when origin/release/0.x exists.
function maintenanceMajors() {
  return git(['for-each-ref', '--format=%(refname:lstrip=3)', 'refs/remotes/origin/release/'])
    .toString('utf8')
    .split('\n')
    .map((name) => name.match(/^release\/(\d+)\.x$/))
    .filter(Boolean)
    .map((m) => Number(m[1]));
}

function checkMainLine() {
  checkBaseBranch();
  if (!isPullRequest) return;
  const after = headPreMode();
  if (basePreMode === 'pre' && after !== 'pre' && !hasGaLabel) {
    fail(
      `This pull request takes main out of pre mode (.changeset/pre.json: "${basePreMode}" -> "${after}"). ` +
        `The next Version Packages release then publishes the major to "latest". ` +
        `If that is the GA release, add the "${GA_LABEL}" label and re-run this check.`,
    );
  }
  if (after === 'pre') return;

  for (const { file, name } of pendingBumps().filter((entry) => entry.bump === 'major')) {
    if (!hasGaLabel) {
      fail(
        `${file} asks for a major bump of ${name}, but main is not in pre mode, so it would publish ` +
          `the major to "latest". Enter pre mode first (pnpm changeset pre enter next), or add the ` +
          `"${GA_LABEL}" label if this is the GA release.`,
      );
    }
  }
  const core = workspacePackages().find((pkg) => pkg.name === GA_PACKAGE);
  if (core && maintenanceMajors().includes(major(core.version))) {
    fail(
      `release/${major(core.version)}.x exists, so main has moved on to the next major, but main is not in pre mode. ` +
        `Merge the pull request that runs "pnpm changeset pre enter next" first; until then main's releases ` +
        `would go to "latest" next to release/${major(core.version)}.x's.`,
    );
  }
}

const maintenance = line.match(/^release\/(\d+)\.x$/);
if (line === 'main') {
  checkMainLine();
} else if (maintenance) {
  checkMaintenanceLine(Number(maintenance[1]));
} else {
  console.log(`"${line}" is not a release line (main or release/<N>.x). Nothing to check.`);
  process.exit(0);
}

if (errors.length > 0) {
  for (const message of errors) console.log(`::error::${message}`);
  process.exit(1);
}
console.log(`The change fits release line "${line}".`);
