---
name: nobody-base-work
description: Use when working inside the nobody-base-work repository on business development, OpenSpec changes, requirements traceability, PostgreSQL database migrations, guard rule updates, testing, Git workflow, commits, or pull requests for this base project.
---

# Nobody Base Work

## Overview

Follow this skill to keep business development on the base project reviewable, traceable, and aligned with the repository guardrails. Prefer the repository's existing templates, service-layer boundaries, PostgreSQL migration workflow, and Git workflow.

## Routing

If the user asks to create, scaffold, or initialize a new business project repository from this base, use `skills/create-nobody-business-project/SKILL.md` first. After the business project exists, return to this skill for normal business development inside that new project.

If the user asks to update or sync an existing business project to a base branch, tag, version, or commit, use `skills/update-nobody-business-project-base/SKILL.md`.

## Start

1. Read `AGENTS.md`.
2. Read the relevant files in `requirements/` and `openspec/`.
3. Read `docs/development-lifecycle.md` and `docs/git-workflow.md`.
4. For database structure changes, read `docs/database-migrations.md`.
5. Run `git status --short --branch` before modifying files.

## Workflow

1. Capture or update the source requirement in `requirements/raw/`.
2. Structure the requirement in `requirements/parsed/`.
3. Record architecture, database, AI, deployment, or workflow decisions in `requirements/decisions/`.
4. Create or update `openspec/changes/<change-id>/` with `proposal.md`, `design.md`, `tasks.md`, and `specs/*.md`.
5. Develop on `codex/<change-id>` from latest `master` unless the user explicitly gives another branch strategy.
6. Implement business rules in `src/modules/*/service.ts` or `src/framework`; keep pages and UI components thin.
7. Use Zod for all external input validation.
8. Update OpenSpec tasks and `requirements/traceability.md`.
9. Run checks matching the change scope before committing.
10. Create a PR with requirements, OpenSpec, tests, risks, and unfinished work.

## Database Rules

1. Treat PostgreSQL as the only primary database path.
2. Use `drizzle-orm/pg-core` in `src/framework/db/schema.ts`.
3. Generate schema changes with `pnpm db:generate`.
4. Apply migrations with `pnpm db:migrate` against PostgreSQL.
5. Commit migration SQL under `drizzle/`.
6. Do not use SQLite as a fallback path.
7. Do not use `pnpm db:push` for delivery, deployment, or client environment upgrades.
8. Do not execute AI-generated arbitrary SQL without human review.

## Templates

Use repository templates before inventing new structure:

1. `templates/requirement/` for source, parsed requirement, decision, and traceability rows.
2. `templates/openspec-change/` for OpenSpec changes.
3. `templates/module/` for new business modules.
4. `templates/api/` for API routes.
5. `templates/database/` for database change, migration verification, and rollback notes.
6. `templates/tests/` for service, API, and E2E tests.

## Checks

Run the narrowest reliable set first, then broaden when scope requires it:

1. Always run `pnpm guard` before committing.
2. Run `pnpm verify` for ordinary development.
3. Run `pnpm verify:full` when routes, pages, or end-to-end behavior change.
4. Run `pnpm db:migrate` when database schema or migration files change.

## Safety

1. Never commit `.env`, secrets, local database files, build output, coverage, or test reports.
2. Never run destructive Git commands unless the user explicitly asks.
3. Never merge remote `master` without explicit user confirmation.
4. Keep each AI branch to one task scope; create a follow-up change for unrelated issues.
