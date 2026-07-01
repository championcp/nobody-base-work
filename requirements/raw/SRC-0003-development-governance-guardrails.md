# SRC-0003 Development governance guardrails

## 来源

用户提出：把所有开发流程和规范固化在底座中，并强调开发要遵循 Git workflow 规范。

## 原始意图摘要

底座不仅需要文档说明，还需要模板、脚本和检查命令，确保后续业务开发时 AI 工具能严格遵循需求、OpenSpec、模块分层、测试、traceability、Git workflow 和 PR 审查流程。

## 不确定事项

1. 是否需要接入 GitHub Actions CI。
2. 是否需要提交前 Git hook。
3. guard 检查项后续是否需要按业务场景细化。
