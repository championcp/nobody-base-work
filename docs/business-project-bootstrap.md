# Business Project Bootstrap

## 结论

从底座创建新业务项目时，默认使用脚手架 skill 和脚本，不手工复制目录。业务项目应通过 `git clone --origin upstream-base` 从底座创建，保留 `upstream-base` 远端用于后续同步底座升级。

当前阶段不把完整底座作为 submodule，也不立即拆分 npm package。等底座稳定后，可通过新的 OpenSpec change 演进到 monorepo package 或 npm package。

## 创建方式

在 `nobody-base-work` 仓库根目录运行：

```bash
pnpm project:create -- \
  --target ../your-business-project \
  --project-name your-business-project \
  --display-name "Your Business Project" \
  --origin git@github.com:your-org/your-business-project.git
```

如果希望 AI 自动创建 GitHub 远端仓库并推送初始化后的业务项目，使用：

```bash
pnpm project:create -- \
  --target ../test-base \
  --project-name test-base \
  --display-name "测试底座的业务项目" \
  --create-remote \
  --visibility private \
  --push
```

自然语言提示示例：

```text
基于底座创建项目，项目名称是：test-base，中文名称是测试底座的业务项目。
```

当提示中明确包含“创建 repo / 创建仓库 / 创建新的业务项目 repo”时，AI 可以推导为自动远端创建模式。默认创建私有仓库；如需公开仓库，必须明确说明。

参数说明：

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `--target` | 是 | 新业务项目目录 |
| `--project-name` | 否 | `package.json` 的 name，默认取目录名 |
| `--display-name` | 否 | `.env.example` 和 README 使用的显示名 |
| `--origin` | 否 | 业务项目远端仓库地址 |
| `--create-remote` | 否 | 使用 `gh` 创建 GitHub 远端仓库 |
| `--repo-owner` | 否 | GitHub 用户或组织，默认使用当前 `gh` 登录用户 |
| `--repo-name` | 否 | GitHub 仓库名，默认使用项目名 |
| `--visibility` | 否 | `private`、`public` 或 `internal`，默认 `private` |
| `--push` | 否 | 提交项目初始化改动并推送到 `origin` |
| `--base-url` | 否 | 底座仓库 URL 或本地路径，默认取当前仓库 `origin` |
| `--base-branch` | 否 | 底座分支，默认 `master` |

创建后脚本会生成：

```text
PROJECT_BOOTSTRAP.md
```

该文件记录新项目的初始化命令、remotes 和后续开发入口。

## GitHub repo 建立流程

业务项目 GitHub repo 有两种标准创建路径。

### 创建项目时同步建 repo

用户明确要求“创建 repo / 创建仓库 / 创建新的业务项目 repo / 自动建仓并推送”时，AI 可以使用：

```bash
pnpm project:create -- \
  --target ../your-business-project \
  --project-name your-business-project \
  --display-name "Your Business Project" \
  --create-remote \
  --visibility private \
  --push
```

如果业务项目仓库属于指定用户或组织，补充：

```bash
--repo-owner your-org
```

规则：

1. 默认 `--visibility private`。
2. 只有用户明确要求公开仓库时才使用 `--visibility public`。
3. 只有远端创建模式或用户明确要求推送时才使用 `--push`。
4. 不得把业务项目仓库地址配置到 `upstream-base`。

### 本地项目已创建后补建 repo

进入业务项目目录：

```bash
cd ../your-business-project
```

确认当前只有底座升级 remote：

```bash
git remote -v
```

如果只有 `upstream-base`，创建 GitHub repo 并配置业务项目 `origin`：

```bash
gh auth status
gh repo create your-business-project --private --source . --remote origin
git remote -v
```

如果仓库属于指定用户或组织：

```bash
gh repo create your-org/your-business-project --private --source . --remote origin
```

完成后应看到：

```text
origin         git@github.com:your-org/your-business-project.git
upstream-base  git@github.com:your-org-or-user/nobody-base-work.git
```

然后提交并推送初始化分支：

```bash
git switch -c codex/init-project
git add package.json README.md .env.example PROJECT_BOOTSTRAP.md requirements/traceability.md
git commit -m "chore: 初始化业务项目脚手架"
git push -u origin codex/init-project
```

## 新项目初始化

进入新业务项目：

```bash
cd ../your-business-project
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm guard
```

如果创建时未提供 `--origin`，再补充业务项目远端：

```bash
git remote add origin git@github.com:your-org/your-business-project.git
```

如果创建时使用了 `--create-remote --push`，脚本会：

1. 创建 GitHub 仓库。
2. 将新项目的 `origin` 指向该仓库。
3. 提交 `package.json`、README、`.env.example` 和 `PROJECT_BOOTSTRAP.md` 的初始化改动。
4. 推送当前 `master` 到新业务仓库。

首次推送前，建议创建初始化分支：

```bash
git switch -c codex/init-project
```

## 业务开发边界

业务项目应优先扩展：

```text
src/modules/<business>/
app/admin/<business>/
app/api/<business>/
requirements/
openspec/changes/
tests/
```

谨慎修改：

```text
src/framework/
scripts/
templates/
skills/
AGENTS.md
docs/development-*.md
```

如果必须修改底座核心文件，应创建独立 OpenSpec change，并在 PR 中说明对未来底座升级的影响。

## 同步底座升级

业务项目后续同步底座升级时，优先使用 repo-local skill：

```text
更新底座到远端master分支的版本
```

AI 应使用：

```text
skills/update-nobody-business-project-base/SKILL.md
```

等价脚本命令：

```bash
pnpm project:sync-base -- --target-ref master
```

同步到 tag 或版本号：

```bash
pnpm project:sync-base -- --target-ref v1.2.0
```

脚本会检查工作区、fetch `upstream-base`、解析目标 ref、创建 `codex/sync-base-*` 分支并 merge。冲突时停止并保留冲突现场，不自动解决。

手工流程如下，仅在 skill 或脚本不可用时使用：

```bash
git switch master
git pull --ff-only origin master
git fetch upstream-base
git switch -c codex/sync-base-YYYYMMDD
git merge upstream-base/master
```

解决冲突原则：

1. 底座规范、guard、framework 修复优先采用 `upstream-base`。
2. 业务模块、业务页面、业务需求和业务 OpenSpec 优先保留项目侧。
3. Drizzle migration 只能追加，不能重写或重排已合并 migration。
4. 同步完成后必须运行 `pnpm db:migrate`、`pnpm guard` 和 `pnpm verify`。

## Skill 使用

AI 工具创建新业务项目时，应使用：

```text
skills/create-nobody-business-project/SKILL.md
```

业务项目创建完成后的日常开发，继续使用：

```text
skills/nobody-base-work/SKILL.md
```

业务项目同步底座升级时，使用：

```text
skills/update-nobody-business-project-base/SKILL.md
```

## 与其他方案的关系

| 方案 | 当前建议 | 原因 |
| --- | --- | --- |
| 直接复制目录 | 不推荐 | 丢失底座 Git 历史，后续升级困难 |
| Git submodule | 暂不推荐 | 当前底座是完整应用，路由、数据库和构建边界不够清晰 |
| Monorepo package | 后续演进 | 适合底座稳定后拆分 `base-core`、`base-ui`、`base-guard` |
| npm package | 长期目标 | 需要版本、构建产物、发布权限和 breaking change 策略 |
