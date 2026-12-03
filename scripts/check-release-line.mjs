// Checks that a change fits the release line it targets. See RELEASING.md.
//
// - main carries the next major. Once it is in changesets pre mode, only a pull request
//   labelled `release:ga` may leave pre mode, because that publishes the major to `latest`.
// - release/<N>.x is a maintenance line: every published package stays on N.x, no changeset
//   asks for a major bump, and the line never enters pre mode.
// - On pull requests, `baseBranch` in .changeset/config.json must name the target branch.
//
// Environment:
//   RELEASE_LINE   the target branch: the pull request's base, or the pushed branch
//   IS_PR          "true" on pull requests
//   BASE_PRE_MODE  `mode` of .changeset/pre.json on the target branch, or empty (pull requests only)
//   PR_LABELS      comma-separated labels of the pull request (pull requests only)
//
// Files are read by fixed paths, and git only runs with fixed arguments, so no input from
// the environment ever reaches a file path or a command line.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const GA_LABEL = 'release:ga';
const line = process.env.RELEASE_LINE || '';
const isPullRequest = process.env.IS_PR === 'true';
const basePreMode = process.env.BASE_PRE_MODE || 'none';
const labels = (process.env.PR_LABELS || '').split(',').map((label) => label.trim()).filter(Boolean);

const errors = [];
const fail = (message) => errors.push(message);

const headPreMode = () =>
  existsSync('.changeset/pre.json') ? JSON.parse(readFileSync('.changeset/pre.json', 'utf8')).mode : 'none';

// `git grep` lines as "path:text". No match is not an error.
function gitGrep(args) {
  try {
    return execFileSync('git', ['grep', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
}

// name, version and private of each workspace package, from the top-level fields of its package.json.
function publishedPackages() {
  const packages = new Map();
  for (const hit of gitGrep(['-E', '^  "(name|version|private)":', '--', 'packages/*/package.json'])) {
    const [, path, field, value] = hit.match(/^([^:]+):\s*"(\w+)":\s*(.*?),?\s*$/) || [];
    if (!path) continue;
    const pkg = packages.get(path) || {};
    pkg[field] = JSON.parse(value);
    packages.set(path, pkg);
  }
  return [...packages.values()].filter((pkg) => !pkg.private);
}

// Changeset entries that ask for a major bump, as "file: entry".
function majorChangesets() {
  return gitGrep([
    '--untracked',
    '-E',
    `^[[:space:]]*["']?[^"':]+["']?[[:space:]]*:[[:space:]]*major[[:space:]]*$`,
    '--',
    '.changeset/*.md',
  ]).map((hit) => hit.trim());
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

function checkMaintenanceLine(major) {
  for (const pkg of publishedPackages()) {
    if (Number(String(pkg.version).split('.')[0]) !== major) {
      fail(`${pkg.name} is ${pkg.version}, but ${line} only publishes ${major}.x versions.`);
    }
  }
  for (const entry of majorChangesets()) {
    fail(`A changeset asks for a major bump (${entry}). ${line} takes patch and minor changes only.`);
  }
  const pre = headPreMode();
  if (pre !== 'none') {
    fail(`.changeset/pre.json exists (mode "${pre}"). ${line} is a maintenance line and never enters pre mode.`);
  }
  checkBaseBranch();
}

function checkMainLine() {
  checkBaseBranch();
  if (!isPullRequest) return;
  const after = headPreMode();
  if (basePreMode === 'pre' && after !== 'pre' && !labels.includes(GA_LABEL)) {
    fail(
      `This pull request takes main out of pre mode (.changeset/pre.json: "${basePreMode}" -> "${after}"). ` +
        `The next Version Packages release then publishes the major to "latest". ` +
        `If that is the GA release, add the "${GA_LABEL}" label and re-run this check.`,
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
