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
