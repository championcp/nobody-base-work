# Project Bootstrap Plan

## 项目信息

- Project name:
- Display name:
- Business repo origin:
- Base repo upstream:

## 初始化命令

```bash
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm guard
```

## 首个 change

- Requirement:
- Decision:
- OpenSpec change:
- Branch:

## 检查项

- [ ] `upstream-base` remote 已保留
- [ ] `origin` remote 已指向业务项目仓库
- [ ] `.env.example` 已更新项目显示名
- [ ] `package.json` name 已更新
- [ ] 已创建项目初始化 OpenSpec change
- [ ] 已运行 `pnpm guard`
- [ ] 未提交 `.env`、密钥、本地数据库或构建产物

## 后续同步底座

```bash
git fetch upstream-base
git switch -c codex/sync-base-YYYYMMDD
git merge upstream-base/master
pnpm db:migrate
pnpm guard
pnpm verify
```
