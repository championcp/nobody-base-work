# AGENTS.md

本文件定义 AI 编程代理在 `nobody-base-work` 仓库中的协作规则。默认使用中文沟通、注释、提交说明和 PR 说明。

## 工作前置

1. 修改前必须先阅读相关 `requirements/` 与 `openspec/` 内容。
2. 重大修改必须先创建或更新 OpenSpec change。
3. 不确定的信息必须明确说明，不得臆造。
4. 优先最小改动，保持向后兼容。
5. 每次完成任务后必须更新 `requirements/traceability.md`。
6. 每次完成任务后必须运行与改动范围匹配的测试。
7. 业务开发必须遵循 `docs/development-lifecycle.md`。
8. 新模块、需求、OpenSpec change、API 和测试优先使用 `templates/` 下的模板。
9. 提交前必须运行 `pnpm guard`；常规开发完成后优先运行 `pnpm verify`。
10. 涉及数据库结构变更时必须遵循 `docs/database-migrations.md`。
11. AI 工具进行业务开发时应先阅读 `skills/nobody-base-work/SKILL.md`。
12. 从底座创建新业务项目时必须遵循 `docs/business-project-bootstrap.md`，并优先使用 `skills/create-nobody-business-project/SKILL.md`。

## 架构边界

1. 页面只负责展示和调用 action/API。
2. 业务逻辑必须放在 `src/modules/*/service.ts` 或 `src/framework`。
3. UI 组件不得直接写数据库查询。
4. 数据库访问集中在 framework/db 或 service 层。
5. 所有外部输入必须使用 Zod 校验。
6. 不得写死平台密钥、AI Key 或数据库连接信息。
7. 不得绕过人工确认执行高风险外部操作。
8. 不得直接执行 AI 生成的任意 SQL。
9. 平台发布操作必须默认人工确认，第一阶段只允许 mock/stub。

## OpenSpec 规则

1. 新能力、接口变更、数据结构变更、AI 行为变更、外部平台接入都必须先创建 change。
2. change 至少包含 `proposal.md`、`design.md`、`tasks.md` 和对应 spec。
3. 开发必须以 `tasks.md` 为执行依据。
4. 每完成一个 OpenSpec task，必须更新任务状态。
5. 不得自由扩展第一阶段范围。

## Git 工作流规则

1. 默认不得直接在 `master` 上开发业务功能、修复或流程变更。
2. 开始修改前必须运行 `git status --short --branch`，确认当前分支和未提交变更。
3. 新开发默认从最新 `master` 创建分支，AI 工具使用 `codex/` 前缀，例如 `codex/add-customer-management`。
4. 分支名应优先与 OpenSpec change id 对齐，例如 `codex/add-git-workflow-governance`。
5. 不得使用 `git reset --hard`、`git checkout --`、强制推送等破坏性命令，除非用户明确要求。
6. 不得提交无关改动、数据库本地文件、密钥、`.env`、测试产物或构建产物。
7. 提交前必须检查 `git diff` 和 `git status --short`。
8. 提交信息默认使用中文，格式为 `<type>: <摘要>`，例如 `docs: 固化 Git 工作流规则`。
9. 每个 PR 必须说明关联的 requirements、OpenSpec change、主要改动、验证命令、风险和未完成事项。
10. PR 合并到 `master` 前必须通过必要检查；未经确认不得由 AI 直接合并远端 `master`。
11. AI 开发分支必须保持单一任务范围；发现范围外问题时，新建后续 OpenSpec change，不得顺手扩展。

## 业务项目创建规则

1. 新业务项目默认通过 `pnpm project:create` 创建，不手工复制底座目录。
2. 新业务项目必须保留 `upstream-base` remote，用于后续同步底座升级。
3. `origin` remote 指向业务项目仓库，不得覆盖 `upstream-base`。
4. 脚手架不得自动推送、自动提交或自动合并远端分支。
5. 创建完成后的业务开发仍必须遵循 requirements、OpenSpec、Git workflow、PostgreSQL migration、guard 和 traceability。

## 代码规则

1. 使用 TypeScript strict 模式。
2. Schema 与类型优先放在模块内 `schema.ts` 和 `types.ts`。
3. service 层负责校验、业务规则和数据访问编排。
4. 页面、组件不得承载业务规则。
5. 新增配置必须说明用途、默认值和生效条件。
6. 不新增依赖，除非需求明确且已有规格支持。
7. 数据库以 PostgreSQL 为单主路径，结构变更必须提交 Drizzle migration。
8. `pnpm db:push` 只能用于本地临时验证，不得作为正式交付或甲方环境升级命令。

## 测试规则

1. service 逻辑至少有单元测试示例或覆盖。
2. API 变更必须补充 API 测试。
3. 页面路由变更必须补充或更新 Playwright 测试。
4. 测试失败不得忽略，除非在交付说明中明确阻塞原因和复现命令。

## Guard 规则

1. `pnpm guard` 是底座规范守门脚本，提交前必须通过。
2. guard 覆盖目录完整性、OpenSpec change 结构、requirements 结构、模块骨架、API Zod 校验、页面层数据库访问禁用、PostgreSQL 单主数据库规则、模板完整性和 traceability 基础校验。
3. guard 失败时必须优先修复规范问题，不得通过删除检查项绕过。
4. 修改 guard 规则本身必须创建 OpenSpec change，并在 PR 中说明新增或放宽的检查项。
