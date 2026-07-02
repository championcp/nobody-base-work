# Development

## 开发前检查

1. 阅读相关 `requirements/` 文件。
2. 阅读相关 `openspec/` change 或 spec。
3. 确认任务是否需要新增 OpenSpec change。
4. 确认是否涉及接口、数据库、配置或外部平台边界。
5. 涉及数据库结构时阅读 `docs/database-migrations.md`。
6. 从底座创建新业务项目时阅读 `docs/business-project-bootstrap.md` 和 `skills/create-nobody-business-project/SKILL.md`。
7. 业务项目同步底座时阅读 `skills/update-nobody-business-project-base/SKILL.md`。
8. AI 工具执行业务开发时阅读 `skills/nobody-base-work/SKILL.md`。
9. 运行 `git status --short --branch`，确认当前分支和未提交变更。
10. 如果不是只读排查，默认从最新 `master` 创建工作分支。

## 本地启动

```bash
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm db:seed
pnpm dev
```

## 开发规则

1. 页面只负责展示和调用 API/action。
2. 业务逻辑写入 `src/modules/*/service.ts` 或 `src/framework`。
3. 输入校验使用 Zod。
4. UI 不直接查询数据库。
5. 不写死密钥和连接信息。
6. 不扩大 Foundation MVP 范围。
7. 业务开发流程必须遵循 `docs/development-lifecycle.md`。
8. 新增模块、API、测试和 OpenSpec change 优先使用 `templates/`。
9. 提交前必须运行 `pnpm guard`。
10. 数据库结构变更必须遵循 `docs/database-migrations.md`，提交 Drizzle migration，正式环境不得使用 `pnpm db:push`。
11. 创建新业务项目必须使用 `pnpm project:create` 或说明无法使用脚本的原因。

## 创建新业务项目

```bash
pnpm project:create -- \
  --target ../your-business-project \
  --project-name your-business-project \
  --display-name "Your Business Project" \
  --origin git@github.com:your-org/your-business-project.git
```

详细规则见 `docs/business-project-bootstrap.md`。

## 测试

```bash
pnpm guard
pnpm lint
pnpm typecheck
pnpm test
pnpm test:api
pnpm test:e2e
```

常规开发完成后优先运行：

```bash
pnpm verify
```

涉及页面、路由和端到端流程时运行：

```bash
pnpm verify:full
```

## 完成任务

1. 更新相关 OpenSpec tasks。
2. 更新 `requirements/traceability.md`。
3. 运行测试。
4. 在交付说明中列出未完成事项和风险。

## Git 工作流

详细规则见 `docs/git-workflow.md`。核心原则：

1. 不直接在 `master` 上做业务开发。
2. 分支名优先使用 `codex/<openspec-change-id>`。
3. 提交前必须检查 diff、运行测试、确认没有密钥和无关文件。
4. PR 必须关联 requirements、OpenSpec change、测试结果和风险说明。
5. 合并远端 `master` 前必须通过审查和检查。
