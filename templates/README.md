# Templates

模板目录用于固化底座开发流程，AI 工具和人工开发新增资产时应优先复制这些模板。

## 当前模板

- `openspec-change/`：OpenSpec change 模板。
- `requirement/`：原始需求、结构化需求、决策和追溯行模板。
- `module/`：业务模块 types/schema/service/README 模板。
- `api/`：API route 模板。
- `database/`：数据库结构变更、migration 验证和回滚模板。
- `business-project/`：业务项目创建后的初始化计划模板。
- `tests/`：service、API、E2E 测试模板。

## 使用原则

1. 模板是最低结构要求，可以按业务补充内容。
2. 不得删除输入校验、测试和 traceability 相关段落。
3. 模板中的占位符必须在提交前替换。
