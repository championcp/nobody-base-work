# Spec: Git Workflow Governance

## Overview

The repository MUST define a Git workflow that AI tools and human contributors can follow consistently.

## Requirements

### Branch Governance

The repository MUST treat `master` as the stable baseline branch and use topic branches for development.

#### Scenario: AI starts a new development task

- Given the AI tool needs to modify files
- When it starts work
- Then it checks `git status --short --branch`
- And it uses a `codex/` prefixed branch unless the user requests otherwise

### Commit Governance

The repository MUST define commit preparation rules.

#### Scenario: AI prepares a commit

- Given file changes are complete
- When the AI prepares a commit
- Then it checks `git diff`
- And it excludes unrelated files, secrets, local databases, build outputs, and test artifacts
- And it uses a concise Chinese commit message

### PR Governance

The repository MUST provide a PR template that captures requirements, OpenSpec, changes, verification, and risk.

#### Scenario: contributor opens a PR

- Given a branch is ready for review
- When a PR is opened
- Then the PR description includes linked requirements, OpenSpec change, validation commands, risk, and unfinished work

### Merge Safety

AI tools MUST NOT merge to remote `master` without explicit user confirmation.

#### Scenario: PR is ready

- Given checks have passed
- When merge is considered
- Then the AI waits for explicit user authorization before merging

### Destructive Operation Safety

AI tools MUST NOT run destructive Git commands without explicit user authorization.

#### Scenario: destructive Git operation is needed

- Given a destructive command is proposed
- When the AI explains the operation
- Then it states the impact, backup path, and recovery path before asking for authorization
