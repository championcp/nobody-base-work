# Spec: Customer Reference Module

## Overview

The system MUST provide a minimal customer management reference module that demonstrates the standard business development workflow.

## Requirements

### Customer Data Model

The system MUST define a `customers` table for the reference module.

#### Scenario: database schema is inspected

- Given the repository is checked out
- When reviewers inspect `src/framework/db/schema.ts`
- Then the `customers` table exists with name, phone, source, note, status, created_at, and updated_at fields

### Customer Service Layer

The system MUST provide a customer service that validates inputs and delegates persistence to a repository.

#### Scenario: customer is created through service

- Given valid customer input
- When `createCustomer` is called
- Then the input is validated by Zod
- And the repository receives normalized data

### Customer API

The system MUST provide `/api/customers` for listing and creating customers.

#### Scenario: customer list is requested

- Given the API is called with an optional status filter
- When `GET /api/customers` runs
- Then the query is validated with Zod
- And a JSON response with `ok` and `data` is returned

#### Scenario: customer is submitted

- Given valid customer JSON
- When `POST /api/customers` runs
- Then the body is validated with Zod
- And the created customer is returned with HTTP 201

### Customer Admin Page

The system MUST provide `/admin/customers` as a reference admin page.

#### Scenario: admin opens customer page

- Given the app is running
- When the admin visits `/admin/customers`
- Then the page shows the Customer Reference Module heading
- And a customer creation form is visible

### Reference Boundary

The system MUST label this module as a reference module rather than a complete CRM.

#### Scenario: module documentation is inspected

- Given reviewers inspect `src/modules/customer/README.md`
- Then the documentation states this is a reference module
- And it lists the excluded CRM features
