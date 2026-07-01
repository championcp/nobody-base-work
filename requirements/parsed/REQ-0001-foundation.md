# REQ-0001 Foundation MVP

## 目标

建立 `nobody-base-work` 的可运行、可测试、可追溯的 Foundation MVP。

## 功能需求

1. 初始化 OpenSpec 目录和初始 change。
2. 初始化 requirements 目录和追溯矩阵。
3. 创建 Next.js App Router 工程基础。
4. 创建基础页面和导航。
5. 创建 Drizzle + SQLite 数据库基础。
6. 创建 11 个模块骨架。
7. 创建 AI mock 基础层。
8. 创建平台 adapter 抽象和 mock/stub。
9. 创建 Vitest、Playwright 示例测试。
10. 创建 Dockerfile、Docker Compose、环境样例和部署文档。

## 非功能需求

1. 本地优先，默认不依赖云服务。
2. 工程结构清晰稳定，便于 AI 编程工具协作。
3. 所有外部输入通过 Zod 校验。
4. 不绕过 service 层写业务逻辑。
5. 不在 UI 中直接写数据库查询。
6. 保持 Foundation MVP 范围，不实现完整业务系统。

## 验收口径

1. `pnpm install` 可安装依赖。
2. `pnpm dev` 可启动。
3. `/admin`、`/h5`、`/dashboard` 可访问。
4. `requirements/` 和 `openspec/` 结构完整。
5. 模块、AI、平台、数据库、测试和交付基础文件存在。
6. 基础检查和测试命令可执行。
