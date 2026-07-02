# Design: Business Project Bootstrap Skill

## 设计结论

新增 repo-local skill `skills/create-nobody-business-project`，并提供 Node 脚本作为确定性脚手架入口。脚本通过 `git clone --origin upstream-base` 创建业务项目目录，保留底座 Git 历史和升级远端。

## 目录和模块

涉及：

- `skills/create-nobody-business-project/SKILL.md`
- `skills/create-nobody-business-project/scripts/create-business-project.mjs`
- `docs/business-project-bootstrap.md`
- `templates/business-project/bootstrap-plan.md`
- `skills/nobody-base-work/SKILL.md`
- `scripts/guard-development-flow.ts`
- `package.json`
- `AGENTS.md`
- `docs/development.md`
- `docs/development-lifecycle.md`

## 脚手架入口

新增命令：

```bash
pnpm project:create -- \
  --target ../acme-work \
  --project-name acme-work \
  --display-name "Acme Work" \
  --origin git@github.com:example/acme-work.git
```

脚本行为：

1. 从底座远端或指定 `--base-url` clone 新项目。
2. 将 clone remote 命名为 `upstream-base`。
3. 可选添加业务项目 `origin` remote。
4. 更新新项目 `package.json` 的 `name`。
5. 更新 `.env.example` 的 `APP_NAME`。
6. 更新 README 一级标题。
7. 生成 `PROJECT_BOOTSTRAP.md`，提示后续安装、数据库、验证、提交和推送步骤。
8. 当传入 `--create-remote` 时，通过 `gh repo create` 创建 GitHub 远端并配置 `origin`。
9. 当传入 `--push` 时，提交初始化改动并推送到业务项目 `origin`。

## Skill 行为

`create-nobody-business-project` skill 负责：

1. 判断目标目录、项目名、显示名称和 origin remote 是否明确。
2. 使用脚本创建业务项目。
3. 从自然语言提示中识别“项目名称”和“中文名称”。
4. 只有在用户明确要求创建 repo/仓库时启用远端创建模式。
5. 提醒使用者进入新项目后继续遵循 `nobody-base-work` skill、requirements、OpenSpec、Git workflow 和 PostgreSQL migration。
6. 不自动合并远端。

## 规范同步

新增 `docs/business-project-bootstrap.md` 固化：

1. 创建业务项目的推荐方式。
2. `upstream-base` 远端策略。
3. 新项目初始化步骤。
4. 后续同步底座升级 SOP。
5. 与 submodule、npm package、monorepo package 的边界说明。

## Guard 策略

`pnpm guard` 新增检查：

1. 业务项目创建规范文档存在。
2. `create-nobody-business-project` skill 和脚本存在。
3. `templates/business-project/bootstrap-plan.md` 存在。
4. `package.json` 包含 `project:create` 脚本。

## 测试策略

1. 使用 `quick_validate.py` 校验新增 skill。
2. 执行 `pnpm project:create -- --help`。
3. 使用 `--dry-run --create-remote --push` 验证远端创建命令规划。
4. 使用临时目录实际运行脚本，验证能创建业务项目目录和 `PROJECT_BOOTSTRAP.md`。
5. 运行 `pnpm guard`。
6. 运行 `pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm build`。

## 回滚策略

回滚本 change 即移除新增 skill、脚本、文档、模板和 guard 要求。该变更不修改数据库结构和业务运行时。
