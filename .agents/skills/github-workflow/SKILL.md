---
name: github-workflow
description: >-
  Enforces this repository's GitHub Flow workflow: prefixed feature branches,
  Conventional Commits, mandatory lint/build/diff quality gates, structured
  PR creation via gh CLI, and squash-merge cleanup after user approval. Use
  this skill whenever committing, pushing, opening or merging PRs, or syncing
  branches in this project.
---

# GitHub Workflow (Digital Portfolio)

Follow **GitHub Flow** with short-lived branches, Conventional Commits, verified quality gates, and structured Pull Requests into `main`.

## 1. Branching Model

- **Never commit directly to `main`.**
- Always sync `main` before starting new work, then create a prefixed branch:
  ```powershell
  git checkout main; git pull --ff-only; if ($?) { git checkout -b <prefix>/<short-slug> }
  ```
- Allowed branch prefixes (lowercase, hyphenated):
  - `feat/<slug>` — new feature, section, or case study
  - `fix/<slug>` — bug fix or accessibility/layout fix
  - `style/<slug>` — visual polish, motion tuning, or CSS updates
  - `refactor/<slug>` — code cleanup without behavior change
  - `docs/<slug>` — documentation, README, or content updates
  - `chore/<slug>` — tooling, CI, dependencies, or agent skills

## 2. Commit Convention

Use **Conventional Commits** with an optional scope:

```text
<type>(<optional-scope>): <imperative lowercase summary>
```

Examples:
- `feat(projects): add case study page for new backend service`
- `fix(palette): close dialog on client-side route change`
- `style(hero): tune kahel signal flow pulse timing`
- `chore(workflow): add github-workflow skill and CI checks`

Keep each commit atomic and focused on one logical change.

## 3. Pre-PR Quality Gates (Mandatory)

Before committing or pushing any branch:

1. **Lint & Build** — both must exit `0`:
   ```powershell
   npm run lint; if ($?) { npm run build }
   ```
2. **Diff Hygiene** — inspect `git status` and `git diff --stat` to confirm:
   - No secrets (`.env*`, API keys, tokens) are present.
   - No build artifacts (`.next/`, logs) or unrelated edits are included.
3. **UI Verification** — whenever changing components, layout, or CSS, verify Desktop (`1440px`) and Mobile (`390px`) in both Light and Dark mode with zero console errors.

## 4. Opening a Pull Request

1. Push the branch with upstream tracking:
   ```powershell
   git push -u origin <branch>
   ```
2. Open a Pull Request against `main` using `gh pr create` with a Conventional Commit title and this structure:
   - `## Summary` (1–3 bullet points)
   - `## Changes` (key files or areas touched)
   - `## Verification` (exact checks run: lint, build, browser checks)
3. Check PR status with `gh pr checks` and **stop to wait for user review/approval before merging**.

## 5. Merging & Post-Merge Cleanup

**Only after explicit user approval** to merge:

1. Squash-merge and delete the remote/local branch:
   ```powershell
   gh pr merge <pr-number> --squash --delete-branch
   ```
2. Sync local `main`:
   ```powershell
   git checkout main; git pull --ff-only
   ```

## 6. Guardrails & Windows PowerShell Notes

- Never force-push `main`, rewrite shared history, or bypass hooks (`--no-verify`).
- On Windows PowerShell 5.1, chain commands with `;` and `if ($?)` instead of `&&`.
- If `gh` is not in the current shell `PATH`, resolve it via `"C:\Program Files\GitHub CLI\gh.exe"`.
