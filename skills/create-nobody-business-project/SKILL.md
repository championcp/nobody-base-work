---
name: create-nobody-business-project
description: Use when Codex needs to create, scaffold, initialize, locally clone, or create a remote GitHub repository for a new business project from the nobody-base-work base project, including natural-language prompts like "基于底座创建项目，项目名称是..." and preserving upstream-base for future base upgrades.
---

# Create Nobody Business Project

## Overview

Create a new business project repo from `nobody-base-work` without losing the future base upgrade path. Prefer the script over manual copying.

## Natural Language Mapping

For a prompt like:

```text
基于底座创建项目，项目名称是：test-base，中文名称是测试底座的业务项目。
```

Infer:

1. `project-name`: `test-base`
2. `display-name`: `测试底座的业务项目`
3. `target`: sibling directory `../test-base` unless the user gives a path
4. `create-remote`: true if the user says create repo, create remote repository, 创建 repo, 创建仓库, or 新业务项目 repo
5. `visibility`: `private` unless the user says public/internal
6. `repo-owner`: current GitHub authenticated user unless the user gives an org/owner
7. `push`: true only when the user asks to create the remote repo automatically, because the remote should receive the initialized project content

Also infer remote creation mode when the user asks in Chinese or English how to create, wire, publish, or set up the GitHub repo for a just-created business project.

## Inputs

Require or infer:

1. `target`: target directory for the new project.
2. `project-name`: package name, defaults to the target directory name.
3. `display-name`: human-facing app name, defaults to title-cased project name.
4. `origin`: optional business project remote URL.
5. `base-url`: optional base repository URL; defaults to this repository's `origin`.
6. `create-remote`: create a GitHub repo through `gh`.
7. `repo-owner`: optional GitHub user/org.
8. `visibility`: `private | public | internal`, default `private`.

If `target` is missing and cannot be inferred from `project-name`, ask for it. If remote creation is requested and `repo-owner` is missing, use the authenticated `gh` user. If `origin` is missing and remote creation is not requested, continue without adding `origin` and explain the later command.

## Command

Run from the `nobody-base-work` repository root:

```bash
pnpm project:create -- \
  --target ../my-business-project \
  --project-name my-business-project \
  --display-name "My Business Project" \
  --origin git@github.com:example/my-business-project.git
```

For fully automatic GitHub repo creation and local clone:

```bash
pnpm project:create -- \
  --target ../test-base \
  --project-name test-base \
  --display-name "测试底座的业务项目" \
  --create-remote \
  --visibility private \
  --push
```

Use `--base-url` only when creating from a non-default base repository:

```bash
pnpm project:create -- --target ../my-app --base-url git@github.com:example/nobody-base-work.git
```

## GitHub Repo Creation SOP

Use this SOP when the user explicitly asks to create the GitHub repo, create the remote repo, create the business project repo, publish the initialized project, or asks how to set up `origin` for a newly created business project.

### Create repo during project creation

Run from the `nobody-base-work` repository root:

```bash
pnpm project:create -- \
  --target ../my-business-project \
  --project-name my-business-project \
  --display-name "My Business Project" \
  --create-remote \
  --visibility private \
  --push
```

Add `--repo-owner <owner>` when the user specifies a GitHub user or organization. Use `private` unless the user explicitly asks for `public` or `internal`.

### Create repo after the local project already exists

Run from the business project root:

```bash
gh auth status
gh repo create my-business-project --private --source . --remote origin
git remote -v
git add package.json README.md .env.example PROJECT_BOOTSTRAP.md requirements/traceability.md
git commit -m "chore: 初始化业务项目脚手架"
git push -u origin codex/init-project
```

If the user provides an owner or organization, use `gh repo create <owner>/<repo-name> --private --source . --remote origin`.

After `git remote -v`, verify:

1. `origin` points to the business project repo.
2. `upstream-base` still points to the base repo.

## After Creation

Tell the user to enter the new project and run:

```bash
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm guard
```

Then create the first project initialization branch in the new repo:

```bash
git switch -c codex/init-project
```

## Rules

1. Do not copy directories manually unless the script fails and the fallback is explicitly explained.
2. Create a GitHub repo only when the user explicitly asks to create a repo/remote repository, or passes `--create-remote`.
3. Do not push the new project's `origin` unless the user explicitly asks or remote creation mode is active.
4. Keep `upstream-base`; it is required for future base upgrades.
5. Do not remove `requirements/`, `openspec/`, `templates/`, `skills/`, or guard files from the new project.
6. After creation, use `skills/nobody-base-work/SKILL.md` inside the new project for normal business development.
7. Never replace `upstream-base` with the business project repo URL.
