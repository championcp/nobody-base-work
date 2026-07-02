# Spec: Business Project Base Sync

## Overview

The system MUST provide a skill-driven workflow for synchronizing a business project with a specified base project ref while preserving business project Git safety.

## Requirements

### Base Sync Skill

The system MUST provide a repo-local skill for updating business projects from `upstream-base`.

#### Scenario: skill is inspected

- Given AI tools inspect `skills/update-nobody-business-project-base/SKILL.md`
- Then they can identify prompts such as `更新底座到远端 master 分支的版本`
- And they can identify the script command and safety checks

### Target Ref Resolution

The system MUST support branch, tag, version, and commit ref targets.

#### Scenario: remote master is requested

- Given the user asks to update the base to remote `master`
- When AI tools use the base sync skill
- Then they run the sync script with `--target-ref master`
- And the script resolves the target against `upstream-base/master`

#### Scenario: tag or version is requested

- Given the user asks to update the base to a tag or version
- When AI tools use the base sync skill
- Then they pass the tag or version as `--target-ref`
- And the script resolves it against fetched Git refs

### Safe Sync Branch

The system MUST avoid direct base sync on the business project `master`.

#### Scenario: sync is executed

- Given the business project worktree is clean
- And `upstream-base` exists
- And the target ref resolves
- When the sync script runs
- Then it creates a `codex/sync-base-*` branch
- And it merges the target base ref into that branch

### Conflict Handling

The system MUST stop on merge conflicts without destructive cleanup.

#### Scenario: merge conflicts occur

- Given the sync script merges a target base ref
- When Git reports merge conflicts
- Then the script exits with a non-zero status
- And it leaves the conflict state for explicit resolution
- And it does not reset, clean, force push, or discard changes

### Verification Guidance

The system MUST document required verification after syncing.

#### Scenario: sync completes

- Given the base sync merge completes
- Then developers are instructed to run `pnpm db:migrate`, `pnpm guard`, and `pnpm verify`
- And update `requirements/traceability.md`
