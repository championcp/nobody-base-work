# Spec: Foundation Capability

## Overview

Foundation MVP MUST provide a local-first, testable, traceable baseline for `nobody-base-work`.

## Requirements

### Engineering Foundation

The system MUST provide a Next.js App Router project configured with TypeScript, pnpm scripts, Tailwind CSS, shadcn/ui conventions, ESLint, and path alias support.

#### Scenario: local development starts

- Given dependencies are installed
- When a developer runs `pnpm dev`
- Then the application starts locally
- And `/admin`, `/h5`, and `/dashboard` are routable

### Requirement Asset Capability

The system MUST provide `requirements/raw`, `requirements/parsed`, `requirements/decisions`, and `requirements/traceability.md`.

#### Scenario: requirement traceability exists

- Given a Foundation MVP task is completed
- When reviewers inspect `requirements/traceability.md`
- Then they can see links between initial source, structured requirements, OpenSpec change, code areas, and tests

### OpenSpec Governance Capability

The system MUST provide `openspec/project.md`, `openspec/changes`, and `openspec/specs`.

#### Scenario: initial change exists

- Given the project is initialized
- When reviewers inspect `openspec/changes/init-nobody-base-work-foundation`
- Then proposal, design, tasks, and foundation spec are present

### Data Foundation Capability

The system MUST use Drizzle ORM with SQLite as local default and reserve PostgreSQL configuration for future deployment.

#### Scenario: local schema is defined

- Given the repository is checked out
- When reviewers inspect `src/framework/db/schema.ts`
- Then the base tables `projects`, `requirements`, `requirement_sources`, `decisions`, `tasks`, `files`, and `audit_logs` are defined

### Module Skeleton Capability

The system MUST provide module skeletons for requirement, openspec, datasource, dataset, analytics, dashboard, knowledge, product, content, channel, and task.

#### Scenario: module contract exists

- Given a module directory is inspected
- Then `types.ts`, `schema.ts`, `service.ts`, and `README.md` exist
- And service inputs are validated with Zod

### AI Foundation Capability

The system MUST provide AI Gateway mock, AI Tool Registry, prompt templates, tool schemas, audit-ready metadata, and human confirmation hook interfaces.

#### Scenario: AI tool registry is available

- Given application code imports the AI registry
- When it lists registered tools
- Then `search_knowledge`, `analyze_dataset`, `generate_content`, `summarize_dashboard`, and `create_requirement_item` are available as mock-capable tools

### Platform Adapter Foundation Capability

The system MUST provide platform adapter abstraction and mock/stub implementations for H5/manual workflows, WeChat Official, WeChat Mini, Alipay Mini, and DingTalk.

#### Scenario: platform operation is not real

- Given a platform adapter method is called in Foundation MVP
- Then it returns mock or unsupported status
- And it does not call a real external platform

### Test Foundation Capability

The system MUST provide Vitest and Playwright configuration with examples for service, API, and H5 route access.

#### Scenario: tests can be invoked

- Given dependencies are installed
- When a developer runs `pnpm test`, `pnpm test:api`, or `pnpm test:e2e`
- Then the configured test runner executes the matching suite

### Delivery Foundation Capability

The system MUST provide Dockerfile, Docker Compose, `.env.example`, and deployment documentation.

#### Scenario: client environment deployment is prepared

- Given an operator reviews deployment docs
- Then they can identify required environment variables, build steps, startup command, and SQLite default behavior
