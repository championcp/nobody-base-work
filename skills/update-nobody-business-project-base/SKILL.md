---
name: update-nobody-business-project-base
description: Use when Codex needs to update or sync an existing nobody-base-work business project such as gaokao to a specified upstream-base branch, tag, version, or commit, including Chinese prompts like "更新底座到远端master分支的版本", "同步底座到 v1.2.0", or "把业务项目更新到指定底座版本".
---

# Update Nobody Business Project Base

## Overview

Update an existing business project from its `upstream-base` remote while preserving the business repo's own `origin`. Use the bundled script instead of hand-writing Git command sequences.

## Natural Language Mapping

Infer:

1. `target-ref`: the requested branch, tag, version, or commit ref.
2. `remote`: `upstream-base` unless the user explicitly gives another base remote.
3. `start-branch`: `master` unless the user explicitly gives another business branch.

Examples:

| Prompt | Command mapping |
| --- | --- |
| `更新底座到远端master分支的版本` | `--target-ref master` |
| `同步底座到 upstream-base/main` | `--target-ref main` |
| `更新到底座 tag v1.2.0` | `--target-ref v1.2.0` |
| `更新到底座版本 1.2.0` | `--target-ref 1.2.0` |

Treat `远端` as the base remote `upstream-base`, not the business repo `origin`.

## Command

Run from the business project root:

```bash
pnpm project:sync-base -- --target-ref master
```

For a tag or version:

```bash
pnpm project:sync-base -- --target-ref v1.2.0
```

For a non-default base remote or start branch:

```bash
pnpm project:sync-base -- \
  --remote upstream-base \
  --start-branch master \
  --target-ref master
```

Use dry-run before actual sync when the target ref or branch strategy is unclear:

```bash
pnpm project:sync-base -- --dry-run --target-ref master
```

## Script Behavior

The script:

1. Checks that the current directory is a Git repo.
2. Fails if the worktree has uncommitted changes.
3. Requires `upstream-base` unless another remote is explicitly provided.
4. Fetches the base remote with tags.
5. Resolves `--target-ref` against remote branches, tags, version-like tags, and commit refs.
6. Switches to `--start-branch`.
7. Pulls `origin/<start-branch>` with `--ff-only` when that remote branch exists.
8. Creates a `codex/sync-base-*` branch.
9. Runs `git merge --no-edit <resolved-ref>`.

## Conflict Handling

If merge conflicts occur, stop. Do not run destructive cleanup commands. Report the conflict state and continue only after the user explicitly asks for conflict resolution.

After conflicts are resolved, run:

```bash
git status --short
pnpm db:migrate
pnpm guard
pnpm verify
```

## Completion

After a clean sync:

1. Run `pnpm db:migrate`.
2. Run `pnpm guard`.
3. Run `pnpm verify`.
4. Update `requirements/traceability.md` with the target ref, sync branch, and checks.
5. Prepare a PR from the sync branch to the business project `master` when the user asks to publish.

## Rules

1. Never replace or remove `upstream-base`.
2. Never use business repo `origin` as the base source.
3. Never sync directly on `master`; always use a `codex/sync-base-*` branch.
4. Never auto-resolve merge conflicts.
5. Never push or merge the business project PR unless the user explicitly asks.
