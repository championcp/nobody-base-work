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
| `SRC-0004` | `REQ-0004` | `DEC-0004` | `openspec/changes/add-customer-reference-module` | `src/modules/customer/*`, `src/framework/db/schema.ts`, `app/api/customers/route.ts`, `app/admin/customers/*`, `src/components/navigation/nav-data.ts`, `README.md` | `pnpm db:push`, `pnpm guard`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:api`, `pnpm test:e2e`, `pnpm build` | Done |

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

- `DATABASE_URL=file:./data/verify-customer.db pnpm db:push`: passed.
- `pnpm guard`: passed.
- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed.
- `pnpm test:api`: passed.
- `pnpm test:e2e`: passed.
- `pnpm build`: passed.
