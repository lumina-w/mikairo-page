# CLAUDE.md: mikairo-page

@AGENTS.md

@.agents/agent-standard.md

### Critical

- The landing never presents a Phase 2 item as available; it only promises
  what the MVP does ([AGENTS.md, Constraints](/AGENTS.md#constraints)).
- No inline `style=""` or `<script>` (JSON-LD aside): the CSP in `vercel.json`
  is `script-src 'self'` and `style-src 'self'` and would block them in
  production ([docs/architecture.md, Security](/docs/architecture.md#security)).
- Any new external origin updates the CSP in `vercel.json` in the same PR, and
  no third-party script loads without the consent the privacy policy requires.
- Only `PUBLIC_*` variables reach the client; never commit `.env` or real
  values ([docs/architecture.md](/docs/architecture.md#environment-variables)).
- Copy and design are not invented here: page copy comes from the owner's
  design, legal texts are templates pending legal review.

### Claude Code

- `.claude/settings.json`: the `SessionStart` hook prints
  `.claude/CHECKPOINT.md`; `PreCompact` and `SessionEnd` remind you to run
  `/checkpoint`.
- `/checkpoint` (`.claude/commands/checkpoint.md`): overwrites
  `.claude/CHECKPOINT.md` with the current state.
- `claude.yml` runs the dev agent (`lumina-w/agents` `dev-agent.yml`): an issue
  labeled `dev-ft-ready` or `dev-ft-small` becomes a PR against `dev`,
  `@claude` on a PR asks it to iterate, and a failed CI on its own PR (label
  `dev-agent`) triggers up to two fix rounds. It may only run the commands of
  [AGENTS.md, Commands](/AGENTS.md#commands).
- `qa.yml` runs the QA agent (`lumina-w/agents` `qa-agent.yml`) when an issue
  gets `testing-qa-ready`: it validates what is on `dev`, closes the issue when
  it passes and files a `bug` + `dev-ft-ready` issue when it fails.

### Shared git flow

<!-- shared-git-flow:start -->

@.claude/shared-git-flow.md

<!-- shared-git-flow:end -->
