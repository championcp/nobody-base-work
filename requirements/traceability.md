# Traceability Matrix

| Source | Requirement | Decision | OpenSpec | Code / Docs | Tests | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `openspec/changes/init-nobody-base-work-foundation` | `AGENTS.md`, `README.md`, `docs/architecture.md`, `docs/deployment.md` | `pnpm lint`, `pnpm typecheck`, `pnpm build` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Engineering Foundation` | `package.json`, `app/`, `src/components/` | `pnpm build`, `tests/e2e/h5.spec.ts` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Data Foundation Capability` | `src/framework/db/`, `drizzle.config.ts`, `scripts/` | `pnpm db:push`, `pnpm db:seed` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Module Skeleton Capability` | `src/modules/*` | `tests/unit/requirement-service.test.ts` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: AI Foundation Capability` | `src/ai/` | `pnpm typecheck`, `pnpm lint` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Platform Adapter Foundation Capability` | `src/platform/` | `pnpm typecheck`, `pnpm lint` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Test Foundation Capability` | `vitest.config.ts`, `playwright.config.ts`, `tests/` | `pnpm test`, `pnpm test:api`, `pnpm test:e2e` | Done |
| `SRC-0001` | `REQ-0001` | `DEC-0001` | `foundation: Delivery Foundation Capability` | `Dockerfile`, `docker-compose.yml`, `.env.example`, `docs/deployment.md` | `pnpm build` | Done |
| `SRC-0002` | `REQ-0002` | `DEC-0002` | `openspec/changes/add-git-workflow-governance` | `AGENTS.md`, `docs/git-workflow.md`, `docs/development.md`, `.github/pull_request_template.md` | `pnpm lint`, `pnpm typecheck` | Done |
| `SRC-0003` | `REQ-0003` | `DEC-0003` | `openspec/changes/add-development-governance-guardrails` | `AGENTS.md`, `docs/development-lifecycle.md`, `docs/checklists/*`, `templates/*`, `scripts/guard-development-flow.ts`, `package.json` | `pnpm guard`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:api`, `pnpm build` | Done |
| `SRC-0005` | `REQ-0005` | `DEC-0005` | `openspec/changes/switch-foundation-database-to-postgresql` | `src/framework/db/*`, `drizzle/`, `drizzle.config.ts`, `docker-compose.yml`, `.env.example`, `scripts/*`, `docs/*`, `templates/database/*`, `skills/nobody-base-work/*`, `.github/pull_request_template.md`, `package.json` | `pnpm db:generate`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm guard`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:api`, `pnpm test:e2e`, `pnpm build`, `quick_validate.py skills/nobody-base-work` | Done |
| `SRC-0004` | `REQ-0004` | `DEC-0004` | `openspec/changes/add-customer-reference-module` | `src/modules/customer/*`, `src/framework/db/schema.ts`, `app/api/customers/route.ts`, `app/admin/customers/*`, `src/components/navigation/nav-data.ts`, `README.md` | `pnpm db:migrate`, `pnpm guard`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:api`, `pnpm test:e2e`, `pnpm build` | Done |
| `SRC-0006` | `REQ-0006` | `DEC-0006` | `openspec/changes/add-business-project-bootstrap-skill` | `skills/create-nobody-business-project/*`, `docs/business-project-bootstrap.md`, `templates/business-project/bootstrap-plan.md`, `scripts/guard-development-flow.ts`, `package.json`, `AGENTS.md`, `docs/development*.md` | `quick_validate.py skills/create-nobody-business-project`, `pnpm project:create -- --help`, temporary project creation, `pnpm guard`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` | Done |
| `SRC-0007` | `REQ-0007` | `DEC-0007` | `openspec/changes/improve-business-project-repo-creation` | `skills/create-nobody-business-project/*`, `docs/business-project-bootstrap.md`, `templates/business-project/bootstrap-plan.md` | `pnpm project:create -- --help`, `pnpm project:create -- --dry-run --create-remote --push`, `pnpm guard`, `pnpm verify` | Done |
| `SRC-0008` | `REQ-0008` | `DEC-0008` | `openspec/changes/add-business-project-base-sync-skill` | `skills/update-nobody-business-project-base/*`, `docs/business-project-bootstrap.md`, `docs/development*.md`, `templates/business-project/bootstrap-plan.md`, `scripts/guard-development-flow.ts`, `package.json` | `quick_validate.py skills/update-nobody-business-project-base`, `pnpm project:sync-base -- --help`, `pnpm project:sync-base -- --dry-run --target-ref master`, temporary Git sync test, `pnpm guard`, `pnpm verify` | Done |

## Verification Record

2026-07-01:

- `pnpm install`: passed.
- `pnpm peers check`: passed.
- `pnpm db:push`: passed.
- `pnpm db:seed`: passed.
- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm test:e2e`: passed.
- `pnpm build`: passed.

2026-07-01 Git workflow governance:

- `pnpm lint`: passed.
- `pnpm typecheck`: passed.

2026-07-01 Development governance guardrails:

- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm build`: passed.

2026-07-01 Customer reference module:

- `pnpm db:migrate`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm test:e2e`: passed.
- `pnpm build`: passed.

2026-07-01 PostgreSQL primary database:

- `pnpm db:generate`: passed.
- `docker compose up -d postgres`: passed.
- `pnpm db:migrate`: passed.
- `pnpm db:seed`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm build`: passed.

2026-07-01 PostgreSQL governance completion:

- `quick_validate.py skills/nobody-base-work`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm db:migrate`: passed.
- `pnpm db:seed`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm test:e2e`: passed.
- `pnpm build`: passed.

2026-07-01 PR #5 conflict resolution:

- `pnpm db:generate`: passed.
- `docker compose up -d postgres`: passed.
- `pnpm db:migrate`: passed.
- `pnpm db:seed`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm test:e2e`: passed.
- `pnpm build`: passed.

2026-07-02 Business project bootstrap skill:

- `quick_validate.py skills/create-nobody-business-project`: passed.
- `pnpm project:create -- --help`: passed.
- `pnpm project:create -- --dry-run --create-remote --push`: passed.
- Temporary project creation with `pnpm project:create`: passed.
- `docker compose up -d postgres`: passed.
- `pnpm db:migrate`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm build`: passed.

2026-07-02 Business project repo creation SOP:

- `pnpm project:create -- --help`: passed.
- `pnpm project:create -- --dry-run --target ../gaokao-doc-check --project-name gaokao-doc-check --display-name "高考志愿检查" --create-remote --visibility private --push`: passed.
- `pnpm guard`: passed.
- `pnpm verify`: passed.

2026-07-02 Business project base sync skill:

- `quick_validate.py skills/update-nobody-business-project-base`: passed.
- `pnpm project:sync-base -- --help`: passed.
- `pnpm project:sync-base -- --dry-run --target-ref master`: passed.
- Temporary Git sync test: passed.
- `pnpm project:create -- --dry-run --target ../skill-sync-doc-check --project-name skill-sync-doc-check --display-name "同步底座检查"`: passed.
- `pnpm guard`: passed.
- `pnpm verify`: passed.
