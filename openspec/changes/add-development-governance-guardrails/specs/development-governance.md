# Spec: Development Governance Guardrails

## Overview

The repository MUST provide durable development governance assets so AI tools and human contributors can follow the same process for future business development.

## Requirements

### Development Lifecycle SOP

The repository MUST document the required development lifecycle from requirement intake to PR merge.

#### Scenario: contributor starts a business feature

- Given a contributor needs to build a new business feature
- When they inspect repository guidance
- Then `docs/development-lifecycle.md` explains the required sequence from requirements to OpenSpec, branch, implementation, tests, traceability, and PR

### Template Governance

The repository MUST provide templates for common development artifacts.

#### Scenario: AI creates a new module

- Given a new module is required
- When the AI prepares files
- Then `templates/module` provides the minimum required files and structure

### Guard Script

The repository MUST provide a guard script that validates core workflow rules.

#### Scenario: contributor prepares a commit

- Given changes are ready
- When `pnpm guard` is executed
- Then it verifies governance files, OpenSpec changes, requirements structure, module skeletons, API Zod usage, UI database boundaries, and templates

### Standard Verification Commands

The repository MUST provide standard verification commands.

#### Scenario: contributor completes a normal development task

- Given implementation is complete
- When `pnpm verify` is executed
- Then guard, lint, typecheck, tests, and build run in a fixed sequence

#### Scenario: contributor changes page routing or E2E behavior

- Given page routing or end-to-end flow changed
- When `pnpm verify:full` is executed
- Then guard, lint, typecheck, unit/API/E2E tests, and build run in a fixed sequence

### Review Checklist

The repository MUST provide review checklists for development and PR review.

#### Scenario: reviewer inspects a PR

- Given a PR is ready for review
- When the reviewer opens repository checklists
- Then they can validate requirements, OpenSpec, architecture, safety, tests, and traceability
