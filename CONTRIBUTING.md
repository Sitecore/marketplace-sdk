# Contributing to Sitecore Marketplace SDK

Thank you for your interest in contributing! We welcome contributions from the community to help improve this project.

## How to contribute

1. **Fork the repository** and create your branch from the release line you target, usually `main` (see [Release lines](#release-lines)).
2. **Install dependencies** using `pnpm install`.
3. **Make your changes** in a new branch.
4. **Write and run tests** to ensure your changes are correct.
5. **Submit a pull request** against the same release line, with a clear description of your changes.

## Release lines

`main` carries the next major version. When work on a new major starts, the current major moves to a maintenance branch, `release/<N>.x`, which only takes fixes. The first one is `release/0.x`; until it exists, every change targets `main`.

Pick the branch by what your change is:

| Your change | Target branch |
| --- | --- |
| A feature, a breaking change, or anything for the next major | `main`. A breaking change (a `major` changeset) is accepted once `main` is in pre mode for the next major. |
| A security fix, or a compatibility fix that Sitecore hosts need, for apps still on 0.x | `release/0.x` |

On a maintenance line:

- Changesets are `patch` or `minor`, and versions stay on that major. CI's release line check fails otherwise.
- A minor that moves a package out of another package's peer range (for example `client` 0.6.0 while `xmc` expects `^0.5.0`) widens that range in the same pull request.
- If the fix also applies to `main`, say so in the pull request. After it merges, the commit is cherry-picked into a pull request for `main`.
- `main` is never merged into a maintenance line.

How each line is published is in [RELEASING.md](RELEASING.md).

## Code style

- Follow the existing code style and conventions.
- Use TypeScript for all new code.

## Commit Messages

- Use clear, descriptive commit messages.
- Reference related issues when applicable.

## Changesets

- All pull requests must include a [changeset](https://github.com/changesets/changesets) describing the changes.
- To add a changeset, run:
  ```sh
  pnpm changeset
  ```
- If your PR does not affect published packages (e.g., docs-only or CI changes), add an empty changeset by running:
  ```sh
  pnpm empty-changeset
  ```

## Reporting Issues

- Use the issue tracker to report bugs or request features.
- Provide as much detail as possible.

## AI-assisted development

- Cursor users should follow the repo guidance under `.cursor/rules/`.
- GitHub Copilot users should use `.github/copilot-instructions.md` for project-wide guidance.
- General-purpose LLM tools can use `llms.txt` for a concise overview of the repo and its main source-of-truth files.
- AI-generated contributions should still follow the same review standards, tests, and changeset requirements as any other contribution.
- All contributors, with or without AI tools, must follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Code of Conduct

- Be respectful and inclusive.
- This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md).

## Questions?

If you have any questions, open an issue or start a discussion.

Thank you for helping make this project better!
