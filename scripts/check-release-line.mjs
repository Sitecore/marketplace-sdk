// Checks that a change fits the release line it targets. See RELEASING.md.
//
// - main carries the next major. Once it is in changesets pre mode, only a pull request
//   labelled `release:ga` may leave pre mode, because that publishes the major to `latest`.
// - release/<N>.x is a maintenance line: every published package stays on N.x, no changeset
//   asks for a major bump, and the line never enters pre mode.
// - On pull requests, `baseBranch` in .changeset/config.json must name the target line.
//
// Environment:
//   RELEASE_LINE  the target branch: the pull request's base, or the pushed branch
//   BASE_REF      the target branch as fetched, e.g. origin/main (pull requests only)
//   PR_LABELS     comma-separated labels of the pull request (pull requests only)

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const GA_LABEL = 'release:ga';
const line = process.env.RELEASE_LINE || '';
const baseRef = process.env.BASE_REF || '';
const labels = (process.env.PR_LABELS || '').split(',').map((label) => label.trim()).filter(Boolean);
const isPullRequest = baseRef !== '';

const errors = [];
const fail = (message) => errors.push(message);

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

const preState = (json) => (json ? json.mode : 'none');

function headPreJson() {
  return existsSync('.changeset/pre.json') ? readJson('.changeset/pre.json') : null;
}

function basePreJson() {
  try {
    const text = execFileSync('git', ['show', `${baseRef}:.changeset/pre.json`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function publishedPackages() {
  return readdirSync('packages', { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join('packages', entry.name, 'package.json')))
    .map((entry) => readJson(join('packages', entry.name, 'package.json')))
    .filter((pkg) => !pkg.private);
}

// Returns [{ file, pkg, bump }] for every pending changeset entry.
function pendingBumps() {
  const bumps = [];
  for (const file of readdirSync('.changeset')) {
    if (!file.endsWith('.md') || file === 'README.md') continue;
    const text = readFileSync(join('.changeset', file), 'utf8');
    const frontMatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontMatter) continue;
    for (const row of frontMatter[1].split(/\r?\n/)) {
      const entry = row.match(/^\s*["']?([^"':]+)["']?\s*:\s*(major|minor|patch|none)\s*$/);
      if (entry) bumps.push({ file, pkg: entry[1], bump: entry[2] });
    }
  }
  return bumps;
}

function checkBaseBranch() {
  if (!isPullRequest) return;
  const { baseBranch } = readJson('.changeset/config.json');
  if (baseBranch !== line) {
    fail(
      `.changeset/config.json has baseBranch "${baseBranch}", but this pull request targets "${line}". ` +
        `Each release line names itself, so changesets compares with the right branch.`,
    );
  }
}

function checkMaintenanceLine(major) {
  for (const pkg of publishedPackages()) {
    const versionMajor = Number(pkg.version.split('.')[0]);
    if (versionMajor !== major) {
      fail(`${pkg.name} is ${pkg.version}, but ${line} only publishes ${major}.x versions.`);
    }
  }
  for (const { file, pkg, bump } of pendingBumps()) {
    if (bump === 'major') {
      fail(`.changeset/${file} asks for a major bump of ${pkg}. ${line} takes patch and minor changes only.`);
    }
  }
  const pre = headPreJson();
  if (pre) {
    fail(`.changeset/pre.json exists (mode "${pre.mode}"). ${line} is a maintenance line and never enters pre mode.`);
  }
  checkBaseBranch();
}

function checkMainLine() {
  checkBaseBranch();
  if (!isPullRequest) return;
  const before = preState(basePreJson());
  const after = preState(headPreJson());
  if (before === 'pre' && after !== 'pre' && !labels.includes(GA_LABEL)) {
    fail(
      `This pull request takes main out of pre mode (.changeset/pre.json: "${before}" -> "${after}"). ` +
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
