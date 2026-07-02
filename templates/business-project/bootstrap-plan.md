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

## GitHub repo

如果创建项目时尚未配置 `origin`，使用以下流程创建业务项目 GitHub repo：

```bash
gh auth status
gh repo create <repo-owner>/<repo-name> --private --source . --remote origin
git remote -v
git add package.json README.md .env.example PROJECT_BOOTSTRAP.md requirements/traceability.md
git commit -m "chore: 初始化业务项目脚手架"
git push -u origin codex/init-project
```

检查 remote 时，`origin` 必须指向业务项目仓库，`upstream-base` 必须继续指向底座仓库。

## 检查项

- [ ] `upstream-base` remote 已保留
- [ ] `origin` remote 已指向业务项目仓库
- [ ] `.env.example` 已更新项目显示名
- [ ] `package.json` name 已更新
- [ ] 已创建项目初始化 OpenSpec change
- [ ] 已运行 `pnpm guard`
- [ ] 未提交 `.env`、密钥、本地数据库或构建产物

## 后续同步底座

优先使用同步底座 skill：

```text
更新底座到远端master分支的版本
```

等价命令：

```bash
pnpm project:sync-base -- --target-ref master
```

同步到 tag 或版本号：

```bash
pnpm project:sync-base -- --target-ref v1.2.0
```

手工 fallback：

```bash
git fetch upstream-base
git switch -c codex/sync-base-YYYYMMDD
git merge upstream-base/master
pnpm db:migrate
pnpm guard
pnpm verify
```
