# Development Lifecycle

## 结论

本底座的业务开发流程固定为：

```text
需求进入 -> 需求结构化 -> OpenSpec change -> 分支开发 -> 模块实现 -> API/action -> 页面 -> 测试 -> traceability -> PR -> 合并 master
```

AI 工具和人工开发都必须沿这个流程执行。不得从页面直接堆业务逻辑，也不得绕过 OpenSpec 和 traceability。

如果是从底座创建全新的业务项目 repo，先执行 `docs/business-project-bootstrap.md` 中的项目创建流程，再进入本文档定义的业务开发流程。

## 1. 需求进入

原始需求必须进入 `requirements/raw/`，文件名使用：

```text
SRC-XXXX-short-title.md
```

要求：

1. 保留需求来源和背景。
2. 明确当前问题和目标。
3. 明确不确定事项。
4. 不把推测写成结论。

推荐使用 `templates/requirement/raw.md`。

## 2. 需求结构化

结构化需求进入 `requirements/parsed/`，文件名使用：

```text
REQ-XXXX-short-title.md
```

要求：

1. 说明目标。
2. 拆分功能需求和非功能需求。
3. 写明验收口径。
4. 标注边界和不做事项。

推荐使用 `templates/requirement/parsed.md`。

## 3. 决策记录

影响架构、数据库、接口、AI、平台、部署和安全边界的决定必须写入 `requirements/decisions/`。

文件名使用：

```text
DEC-XXXX-short-title.md
```

推荐使用 `templates/requirement/decision.md`。

## 4. OpenSpec change

重大开发必须创建：

```text
openspec/changes/<change-id>/
├─ proposal.md
├─ design.md
├─ tasks.md
└─ specs/<capability>.md
```

`change-id` 应使用动词开头，例如：

- `add-customer-management`
- `improve-dashboard-export`
- `fix-requirement-traceability`

推荐复制 `templates/openspec-change/`。

## 5. Git 分支

开发分支必须从最新 `master` 创建：

```bash
git switch master
git pull --ff-only
git switch -c codex/<change-id>
```

不直接在 `master` 上开发。详细规则见 `docs/git-workflow.md`。

## 5.1 业务项目 repo 创建

从底座创建新的业务项目 repo 时，必须使用：

```bash
pnpm project:create -- --target ../your-business-project
```

要求：

1. 保留 `upstream-base` remote。
2. 业务项目 `origin` 单独配置。
3. 不手工复制底座目录。
4. 不自动推送或合并远端。
5. 创建后继续补充项目初始化 requirements、decision 和 OpenSpec change。

详细规则见 `docs/business-project-bootstrap.md`。

## 5.2 业务项目同步底座

业务项目后续同步底座升级时，优先使用：

```bash
pnpm project:sync-base -- --target-ref master
```

自然语言提示示例：

```text
更新底座到远端master分支的版本
```

要求：

1. 保留 `upstream-base` remote。
2. 从 `master` 创建 `codex/sync-base-*` 同步分支。
3. 不直接在业务项目 `master` 上合并底座。
4. 冲突时保留现场，不自动解决。
5. 同步后运行 `pnpm db:migrate`、`pnpm guard` 和 `pnpm verify`。

详细规则见 `docs/business-project-bootstrap.md` 和 `skills/update-nobody-business-project-base/SKILL.md`。

## 6. 模块实现

业务能力优先放在已有模块中。如果必须新增模块，必须包含：

```text
src/modules/<module>/
├─ types.ts
├─ schema.ts
├─ service.ts
└─ README.md
```

规则：

1. `types.ts` 管理 TypeScript 类型。
2. `schema.ts` 管理 Zod 输入输出 schema。
3. `service.ts` 管理业务规则和数据访问编排。
4. 页面和组件不得直接写业务规则。

推荐使用 `templates/module/`。

## 7. API 和页面

API route 必须使用 Zod 校验外部输入。页面只负责展示和调用 API/action。

禁止：

1. `app/**/page.tsx` 直接导入 `src/framework/db/client`。
2. UI 组件直接导入数据库 client。
3. 页面里直接写 SQL。
4. 前端暴露平台密钥、AI Key、数据库连接。

推荐使用 `templates/api/route.ts`。

## 8. 数据库变更

数据库以 PostgreSQL 为单主路径。任何数据库结构变更都必须遵循 `docs/database-migrations.md`。

要求：

1. 先更新 requirements、decision 和 OpenSpec change。
2. 修改 `src/framework/db/schema.ts` 后执行 `pnpm db:generate`。
3. 审查并提交 `drizzle/` 下的 migration。
4. 使用 PostgreSQL 执行 `pnpm db:migrate` 验证。
5. PR 中说明数据库影响、升级验证和回滚策略。
6. 不得把 `pnpm db:push` 作为正式交付或升级命令。

推荐使用 `templates/database/`。

## 9. 测试

按改动范围选择测试：

| 改动类型 | 必要测试 |
| --- | --- |
| service 逻辑 | unit test |
| API route | API test |
| 页面路由 | E2E test |
| 配置或构建 | `pnpm build` |
| 规范或目录结构 | `pnpm guard` |
| 数据库结构 | `pnpm db:generate` + `pnpm db:migrate` |

推荐使用 `templates/tests/`。

## 10. Traceability

完成任务后必须更新 `requirements/traceability.md`。

至少记录：

1. Source。
2. Requirement。
3. Decision。
4. OpenSpec。
5. Code / Docs。
6. Tests。
7. Status。

## 11. 提交前检查

提交前必须运行：

```bash
pnpm guard
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

常规简写：

```bash
pnpm verify
```

涉及页面或路由时运行：

```bash
pnpm verify:full
```

## 12. PR 与合并

PR 必须包含：

1. 关联需求与规格。
2. 变更内容。
3. 接口、配置、数据库影响。
4. 验证结果。
5. 风险与未完成事项。
6. AI 协作检查。

未经用户确认，AI 不得合并远端 `master`。
