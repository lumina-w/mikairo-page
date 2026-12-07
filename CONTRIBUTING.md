# Contributing to mikairo-page

## Contents

<!-- toc -->
- [Before you start](#before-you-start)
- [Setup](#setup)
- [Branches and commits](#branches-and-commits)
  - [Branch names](#branch-names)
  - [Commit messages](#commit-messages)
- [Making a change](#making-a-change)
- [Checks a pull request needs](#checks-a-pull-request-needs)
- [Review](#review)
<!-- tocstop -->

## Before you start

Every contributor, person or AI agent, follows the
[agent standard](/.agents/agent-standard.md) and the
[git flow](/.claude/shared-git-flow.md) of this repository. They cover
branches, commits, pull requests, verification and merging; this file only
adds what is specific here.

## Setup

What a new contributor needs beyond the README's Getting started:

- Local git hooks, once per clone (layer 1 git hooks and layer 2 Claude Code
  adapters of `@lumina-w/dev-standards`; the symlinks are gitignored):
  `bash <path to a dev-standards checkout>/setup.sh --manager=none`.
- `.commitlintrc.json` extends `@lumina-w/dev-standards/commitlint`, the same
  single line every Lúmina W repository carries.
- Read the product documents listed in
  [`AGENTS.md`, Read before acting](/AGENTS.md#read-before-acting): the landing
  only presents what the MVP does.

## Branches and commits

The values below come from `rules/flow.json` (`branch_naming`) and
`rules/commit-format.env` in `lumina-w/engineering-standards`, which the hooks
and CI enforce. A test there keeps this table identical to them.

### Branch names

Format: `<type>/<short-kebab-case-description>`, or
`<type>/<TICKET-123>-<description>` with a ticket.

| Type | Use it for |
|---|---|
| `feature` | A new capability (`feat` is accepted too) |
| `fix` | A bug fix |
| `chore` | Maintenance with no behaviour change |
| `refactor` | Restructuring code without changing behaviour |
| `docs` | Documentation only |
| `test` | Tests only |
| `security` | A security fix or hardening |

- One task, one branch, one pull request.
- Never a `claude/` prefix or any tool's auto-generated name.
- Exempt: `renovate/*` and `dependabot/*`, opened by bots.

### Commit messages

Format: `<type>(<scope>): <imperative description>`

| Rule | Value |
|---|---|
| Scope | Mandatory, from the list below |
| Header length | 72 characters at most (a trailing ` (#<number>)` does not count) |
| Description | Imperative, lowercase after `: `, no trailing period, no em dash |
| Body | Optional: why the change exists, not what the diff does |
| Breaking change | `!` after the scope and a `BREAKING CHANGE:` footer |

| Type | Use it for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting with no logic change |
| `refactor` | Code change that neither fixes nor adds |
| `perf` | A performance improvement |
| `test` | Adding or fixing tests |
| `build` | Build system, packaging or dependency tooling |
| `ci` | CI configuration and workflows |
| `chore` | Maintenance that fits no other type |
| `revert` | Reverting an earlier commit |

| Scope | Area |
|---|---|
| `api` | API endpoints and contracts |
| `ui` | User interface |
| `db` | Database, models and migrations |
| `auth` | Authentication and authorization |
| `ci` | CI pipelines |
| `deploy` | Deployment and infrastructure |
| `docs` | Documentation |
| `config` | Configuration and rules |
| `tests` | Test suites and fixtures |
| `security` | Security controls |
| `deps` | Dependencies |
| `core` | Core domain logic |
| `seo` | Search engine optimization |
| `a11y` | Accessibility |
| `billing` | Billing and payments |
| `release` | Versions and releases |

Examples: `feat(auth): add password reset endpoint`,
`fix(ui): keep the toast above open dialogs`.

The pull request title uses the same format; it becomes the merge commit's
message.

## Making a change

1. Branch from `dev`, named as above.
2. Make the change with its test, and update any doc it makes false.
3. Commit in the format above.
4. Run the checks below, then open the pull request into `dev`, with the
   body of `.github/pull_request_template.md` (`## What`, `## Why`,
   `## Test plan`, `## Not verified`; tick only what was actually run).

The exact commands are in [`AGENTS.md`, Commands](/AGENTS.md#commands).
Merging into `dev` is automatic once the required checks are green
(`automerge-dev.yml`); nobody merges into `dev` by hand.

## Checks a pull request needs

| Check | What it verifies |
|---|---|
| `ci` | Format check, lint, typecheck, unit tests, build and E2E (`shared-ci-astro.yml`) |
| `audit` | `pnpm audit`, high and critical findings block |
| `gitleaks` | No secrets in the pull request's commits |
| `docs / toc` | Tables of contents are up to date |
| `docs / content` | Links, environment variables, commands, required files and README data |
| Commit lint, PR title, base validation | The commit and PR title format and the `dev -> stg -> main` flow |

## Review

- Code owners come from `.github/CODEOWNERS`; a change to `.github/workflows/`
  or `CODEOWNERS` waits for the owner's approval.
- Scope: the change stays inside the MVP
  (`mikairo-docs/docs/product/mvp-scope.md`) and the page only presents what
  the MVP does.
- CSP: any new external origin is added to `vercel.json` in the same PR.
- Language: English in code and docs; page copy in `es` and `en`; no em dash
  in any rendered string.
- Safety: no secrets, no real configuration values, no TerraCore copy or
  assets.
- Traceability: `CHANGELOG.md` entry under "Unreleased";
  `.claude/CHECKPOINT.md` overwritten.
