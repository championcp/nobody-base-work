# Spec: Business Project Bootstrap

## Overview

The system MUST provide a skill-driven workflow for creating a new business project repository from the base project while preserving future base upgrade paths.

## Requirements

### Business Project Creation Skill

The system MUST provide a repo-local skill for creating a business project from `nobody-base-work`.

#### Scenario: skill is inspected

- Given AI tools inspect `skills/create-nobody-business-project/SKILL.md`
- Then they can identify when to use the skill
- And they can identify the required script and follow-up workflow

### Executable Bootstrap Script

The system MUST provide an executable project creation script.

#### Scenario: help is requested

- Given developers run `pnpm project:create -- --help`
- Then the command prints usage for target, project name, display name, base URL, base branch, and origin remote

#### Scenario: project is created

- Given developers provide a target directory
- When the project creation script runs
- Then a new business project directory is created from the base project
- And the base remote is named `upstream-base`
- And `PROJECT_BOOTSTRAP.md` is generated in the new project

#### Scenario: remote creation is planned

- Given developers run `pnpm project:create` with `--dry-run --create-remote --push`
- Then the command prints planned GitHub repo creation
- And it prints planned initial push to `origin`

### Natural Language Project Creation

The system MUST document how AI tools infer project settings from a concise Chinese prompt.

#### Scenario: Chinese prompt is provided

- Given the prompt says `基于底座创建项目，项目名称是：test-base，中文名称是测试底座的业务项目`
- Then AI tools infer project name `test-base`
- And they infer display name `测试底座的业务项目`
- And they infer target directory `../test-base` unless another path is provided

### Upgrade Path Preservation

The system MUST preserve the future base upgrade path for new business projects.

#### Scenario: remotes are inspected

- Given a business project was created by the script
- When developers inspect Git remotes
- Then `upstream-base` points to the base repository or the provided base URL
- And `origin` is only added when an origin remote is provided

### Bootstrap Governance

The system MUST document the bootstrap workflow and guard the required assets.

#### Scenario: guard is executed

- Given developers run `pnpm guard`
- Then it verifies the business project bootstrap document, skill, script, template, and package script exist
