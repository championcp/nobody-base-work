# Spec: PostgreSQL First Database

## Overview

The system MUST use PostgreSQL as the single primary database for development, testing, and delivery.

## Requirements

### PostgreSQL Primary Database

The system MUST configure PostgreSQL as the only primary database provider.

#### Scenario: environment is configured

- Given developers inspect `.env.example`
- When they read database settings
- Then `DATABASE_PROVIDER` is `postgres`
- And `DATABASE_URL` points to a PostgreSQL URL

### PostgreSQL Drizzle Schema

The system MUST define database schema with Drizzle PostgreSQL core.

#### Scenario: schema is inspected

- Given reviewers inspect `src/framework/db/schema.ts`
- Then it uses `pgTable`
- And it does not use `sqliteTable`

### PostgreSQL Client

The system MUST connect to PostgreSQL through a PostgreSQL driver.

#### Scenario: database client is inspected

- Given reviewers inspect `src/framework/db/client.ts`
- Then it uses `drizzle-orm/postgres-js`
- And it rejects non-postgres providers

### Migration Workflow

The system MUST provide a migration command for PostgreSQL.

#### Scenario: migrations are applied

- Given PostgreSQL is reachable
- When `pnpm db:migrate` runs
- Then Drizzle migrations from `drizzle/` are applied

### SQLite Removal From Primary Path

The system MUST NOT depend on SQLite runtime packages for the primary database path.

#### Scenario: dependencies are inspected

- Given reviewers inspect `package.json`
- Then `better-sqlite3` is not a dependency

### PostgreSQL Governance Guard

The system MUST guard the PostgreSQL single-primary path through repository checks.

#### Scenario: guard is executed

- Given developers run `pnpm guard`
- Then it verifies PostgreSQL config, driver dependency, Drizzle PostgreSQL schema, PostgreSQL client, and migration files
- And it fails when direct SQLite runtime dependencies are reintroduced

### Database Migration Documentation

The system MUST provide executable guidance for database structure changes.

#### Scenario: database workflow is inspected

- Given developers inspect repository documentation and templates
- Then `docs/database-migrations.md` explains generation, verification, delivery, and rollback rules
- And `templates/database/` provides database change, migration verification, and rollback templates

### Project AI Skill

The system MUST provide a project-level AI skill for future business development.

#### Scenario: AI tool starts project work

- Given AI tools inspect `skills/nobody-base-work/SKILL.md`
- Then they can identify the required requirements, OpenSpec, Git, PostgreSQL migration, guard, and PR workflow
