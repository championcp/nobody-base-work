# DEC-0006 Business project bootstrap strategy

## 决策

当前阶段采用“业务项目 repo 从底座 clone，并保留 `upstream-base` 远端”的创建方式，同时提供 repo-local skill 和脚本作为标准入口。当用户明确要求创建远端 repo 时，脚本可以通过 GitHub CLI 创建私有仓库并推送初始化内容。

## 理由

1. 当前底座仍是完整 Next.js 应用，尚未拆成 npm package 或 monorepo package。
2. 通过 `git clone --origin upstream-base` 可以保留底座 Git 历史，后续业务项目能通过 merge 同步底座升级。
3. 脚本化创建比手工复制更稳定，能减少漏改 package name、README、remotes 和初始化清单的问题。
4. repo-local skill 可以让 AI 工具在底座内直接识别和执行标准创建流程。
5. GitHub 远端创建属于外部写操作，必须由用户提示明确触发；默认可见性为 private。

## 影响

1. 业务项目仍需要遵循底座 Git workflow、requirements、OpenSpec、PostgreSQL migration 和 guard 规则。
2. 业务项目应尽量在业务模块、页面、API、requirements 和 OpenSpec 中扩展，减少对底座核心文件的修改。
3. 未来如底座拆成 monorepo package 或 npm package，可在新 change 中升级脚手架策略。
4. 远端创建依赖本地 `gh` 已安装并完成认证。

## 备选方案

1. 直接复制目录：实现简单，但丢失底座 Git 历史，后续升级困难。
2. 使用 git submodule：能隔离仓库，但当前完整应用结构下会增加 Next 路由、数据库和构建集成复杂度。
3. 立即拆分 npm package：长期更优，但当前改动范围过大，不适合作为本次脚手架固化的第一步。
