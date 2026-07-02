# Spec: Business Project Repo Creation

## Overview

The system MUST provide a skill-driven SOP for creating and wiring the GitHub repository of a business project while preserving the base upgrade remote.

## Requirements

### Automatic Repo Creation During Bootstrap

The system MUST document and support GitHub repo creation during business project bootstrap.

#### Scenario: user explicitly asks to create repo

- Given the user asks to create a new business project and explicitly asks to create a repo
- When AI tools use the business project creation skill
- Then they infer `--create-remote`
- And they default visibility to `private` unless the user says otherwise
- And they use `--push` only when remote creation mode is active or the user explicitly asks to push

### Repo Creation After Local Bootstrap

The system MUST document how to create the GitHub repo after a local business project already exists.

#### Scenario: local project exists without origin

- Given a business project has `upstream-base` configured
- And it does not have `origin`
- When developers follow the bootstrap document or generated `PROJECT_BOOTSTRAP.md`
- Then they can create a GitHub repo with `gh repo create`
- And they can configure `origin` without changing `upstream-base`
- And they can commit and push the initialization branch

### Remote Verification

The system MUST document remote verification after repo creation.

#### Scenario: remotes are inspected

- Given GitHub repo creation or origin configuration has completed
- When developers run `git remote -v`
- Then `origin` points to the business project repository
- And `upstream-base` remains pointed at the base repository
