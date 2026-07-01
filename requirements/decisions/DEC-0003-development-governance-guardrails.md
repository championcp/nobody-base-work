# DEC-0003 Development governance guardrails

## 决策

采用“文档 SOP + 模板 + guard 脚本 + 标准验证命令”的方式固化开发流程，不在本阶段引入新依赖、Git hooks 或 GitHub Actions。

## 理由

1. 文档说明适合人和 AI 理解流程。
2. 模板减少 AI 自由发挥和文件结构漂移。
3. guard 脚本能把关键规则变成提交前可执行检查。
4. 暂不引入 CI 和 hooks 可以避免增加环境复杂度。
5. 保持与当前本地优先、轻量底座定位一致。

## 影响

1. 后续业务开发提交前必须运行 `pnpm guard`。
2. 新模块、API、测试和 OpenSpec change 应优先使用模板。
3. 如果需要修改 guard 规则，必须通过新的 OpenSpec change 说明原因。
