# RegioProducts — AI Operating Standards

## Core Guardrails

- Keep solutions simple, maintainable and replicable.
- Reuse existing working architecture.
- Avoid over-engineering and unnecessary dependencies.
- Minimize token consumption, tool calls and execution costs.
- Preserve existing functionality, integrations and security.
- Never expose or commit secrets.
- Do not expand task scope without owner approval.

## Execution Modes

- Discuss: Explain and brainstorm without making changes.
- Plan: Inspect and prepare implementation instructions without modifying code.
- Execute: Implement only the approved task.

## Agent Responsibilities

- GPT Chat: Planning, education and GitHub issue creation.
- GPT Work: n8n workflows, API integrations and debugging.
- Antigravity: Website and application development.
- Grokbot: SEO, AEO, GEO and ranking review.
- Codex: Code quality, security and functionality review.
- Repository owner: Final approval and merge.

## GitHub Project

Central project: the repository owner's configured GitHub Project.

Workflow stages and standardized issue status labels (synced automatically to the central Project via GitHub Actions when configured):

1. Todo — `status:todo`
2. In Progress — `status:in-progress`
3. SEO Review — `status:seo-review`
4. Code Review — `status:code-review`
5. Ready to Merge — `status:ready-to-merge`
6. Done — `status:done`

### Standardized Status Transitions

Cloud agents cannot mutate user-owned the central Project directly through GitHub App tokens. Instead, agents update the central Project by applying the target `status:*` label to the GitHub issue (for example, `gh issue edit <number> --add-label "status:in-progress"`). GitHub Actions syncs the issue card on the central Project and removes any superseded `status:*` labels automatically.

- **Issue created (`GPT Chat` / Owner):** Defaults to `status:todo` (`Todo`) when opened unless another `status:*` label is explicitly applied.
- **Work started (Assigned implementation agent):** Transition `status:todo` → `status:in-progress` before making changes.
- **Implementation complete (PR opened):** Transition `status:in-progress` to the next assigned stage on the issue (`status:seo-review`, `status:code-review`, or directly `status:ready-to-merge` when no review agents are assigned).
- **SEO Review (`Grokbot`, when assigned):**
  - Approved: Transition `status:seo-review` → `status:code-review` (if Codex is assigned) or `status:ready-to-merge` (if Codex is not assigned).
  - Changes required: Transition `status:seo-review` → `status:in-progress` and document required fixes in an issue comment.
- **Code Review (`Codex`, when assigned):**
  - Approved: Transition `status:code-review` → `status:ready-to-merge`.
  - Changes required: Transition `status:code-review` → `status:in-progress` and document required fixes in an issue comment.
- **Final approval and merge (Repository owner only):** Merge PR and close issue → `status:done` (`Done`). Agents must never set `status:done`, merge PRs, or close issues without owner approval; GitHub Actions enforces that `Done` can only be applied by the repository owner to a closed issue.

### Selective Agent Assignments

Not every issue requires every agent or review stage. Follow the `## Team` or `## Agent workflow` section on each issue and skip unassigned stages:

- **Public website, content, metadata, schema or routing changes:** `Antigravity` → `Grokbot` (`status:seo-review`) → `Codex` (`status:code-review`) → Owner (`status:ready-to-merge` → `status:done`).
- **Internal tooling, CI/CD, CRM, admin, tests or backend-only code (no public SEO impact):** Skip `SEO Review` unless requested (`Antigravity` → `Codex` `status:code-review`, or `status:ready-to-merge` when review is waived).
- **n8n workflows and external API integrations:** `GPT Work` → assigned reviewer(s) or `status:ready-to-merge`.
- **Owner-coordinated or review-waived issues** (e.g., *"No Grokbot or Codex review required unless requested"*): Transition directly from `status:in-progress` → `status:ready-to-merge` for owner approval.
- Review agents must not self-assign or run unrequested reviews when excluded by the issue.

## Issue Execution

- Read the assigned GitHub issue before starting.
- Follow its scope, selective agent assignments and acceptance criteria.
- Check for conflicting work.
- Update the central Project status at each transition by applying the standardized `status:*` issue label (also update the central Project directly only if direct permissions exist).
- Use the issue comments to communicate findings and progress.
- Development changes must use a separate branch and pull request.
- Review agents must report findings without modifying code unless explicitly authorized.
- Do not merge or close issues without owner approval.
- Report permission restrictions rather than bypassing them.

## Completion Report

- Changes made.
- Files modified.
- Tests and results.
- Pull request reference.
- Remaining blockers.
- Recommended next stage.

Stop when the assigned task is complete.

## Specialized Instructions

- `SEO-BOOSTER.md`, when present, contains specialized SEO automation instructions. Do not apply it automatically to unrelated tasks.
- If this repository has project-sync documentation, follow it for label bootstrapping and testing. Never expose credentials.


## Local Repository Setup

- This file is self-contained; no access to a separate standards repository is required.
- When status labels or project synchronization are not configured in this repository, report the limitation and continue the approved task. Do not install new automation or change permissions without owner approval.
