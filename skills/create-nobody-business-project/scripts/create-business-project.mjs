#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = parseArgs(process.argv.slice(2));

if (args.help) {
  printHelp();
  process.exit(0);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

function main() {
  const target = args.target ? path.resolve(args.target) : "";
  if (!target) {
    throw new Error("Missing required option: --target <path>");
  }

  ensureTargetAvailable(target);

  const projectName = normalizePackageName(
    args["project-name"] ?? path.basename(target),
  );
  const displayName = args["display-name"] ?? toDisplayName(projectName);
  const baseBranch = args["base-branch"] ?? "master";
  const baseUrl = args["base-url"] ?? gitRemoteUrl("origin") ?? process.cwd();
  const origin = args.origin;
  const createRemote = Boolean(args["create-remote"]);
  const push = Boolean(args.push);
  const visibility = args.visibility ?? "private";
  const repoName = normalizeRepoName(args["repo-name"] ?? projectName);
  const repoOwner = args["repo-owner"];
  const repoFullName = repoOwner ? `${repoOwner}/${repoName}` : repoName;

  if (createRemote && origin) {
    throw new Error("Use either --create-remote or --origin, not both.");
  }

  if (push && !origin && !createRemote) {
    throw new Error("--push requires --origin or --create-remote.");
  }

  if (!["private", "public", "internal"].includes(visibility)) {
    throw new Error("--visibility must be private, public, or internal.");
  }

  const commands = [
    `git clone --origin upstream-base --branch ${baseBranch} ${baseUrl} ${target}`,
    `update package.json name to ${projectName}`,
    `update README title to ${displayName}`,
    `update .env.example APP_NAME to ${displayName}`,
    "write PROJECT_BOOTSTRAP.md",
  ];

  if (origin) {
    commands.push(`git remote add origin ${origin}`);
  }
  if (createRemote) {
    commands.push(`gh repo create ${repoFullName} --${visibility} --source ${target} --remote origin`);
  }
  if (push) {
    commands.push("commit project bootstrap changes");
    commands.push(`git push -u origin ${baseBranch}`);
  }

  if (args["dry-run"]) {
    console.log("Dry run. Planned actions:");
    for (const command of commands) {
      console.log(`- ${command}`);
    }
    return;
  }

  run("git", [
    "clone",
    "--origin",
    "upstream-base",
    "--branch",
    baseBranch,
    baseUrl,
    target,
  ]);

  if (origin) {
    run("git", ["-C", target, "remote", "add", "origin", origin]);
  }

  updatePackageJson(target, projectName);
  updateReadme(target, displayName);
  updateEnvExample(target, displayName);
  writeBootstrapPlan(target, {
    projectName,
    displayName,
    baseUrl,
    baseBranch,
    origin: createRemote ? repoFullName : origin,
    createRemote,
    push,
    visibility,
  });

  if (createRemote) {
    createGitHubRemote(target, {
      repoFullName,
      visibility,
    });
  }

  if (push) {
    commitProjectBootstrap(target, args["initial-commit-message"]);
    run("git", ["-C", target, "push", "-u", "origin", baseBranch]);
  }

  console.log(`Business project created at ${target}`);
  console.log("");
  console.log("Next steps:");
  console.log(`  cd ${target}`);
  console.log("  pnpm install");
  console.log("  docker compose up -d postgres");
  console.log("  pnpm db:migrate");
  console.log("  pnpm guard");
  if (origin || createRemote) {
    if (!push) {
      console.log("  git add package.json README.md .env.example PROJECT_BOOTSTRAP.md");
      console.log('  git commit -m "chore: 初始化业务项目脚手架"');
      console.log(`  git push -u origin ${baseBranch}`);
    }
  } else {
    console.log("  # Option A: create a GitHub repo and wire origin");
    console.log("  gh auth status");
    console.log(`  gh repo create ${projectName} --private --source . --remote origin`);
    console.log("  git remote -v");
    console.log("  # Option B: wire an existing business project repo");
    console.log("  git remote add origin <business-project-git-url>");
  }
}

function parseArgs(argv) {
  const parsed = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === "--") {
      continue;
    }
    if (token === "--help" || token === "-h") {
      parsed.help = true;
      continue;
    }
    if (!token.startsWith("--")) {
      throw new Error(`Unexpected argument: ${token}`);
    }

    const key = token.slice(2);
    if (["dry-run", "create-remote", "push"].includes(key)) {
      parsed[key] = true;
      continue;
    }

    const value = argv[index + 1];
    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for --${key}`);
    }
    parsed[key] = value;
    index += 1;
  }
  return parsed;
}

function printHelp() {
  console.log(`Create a business project from nobody-base-work.

Usage:
  pnpm project:create -- --target <path> [options]

Options:
  --target <path>            Target directory for the business project.
  --project-name <name>      package.json name. Defaults to target basename.
  --display-name <name>      Human-facing app name. Defaults to project name.
  --origin <git-url>         Optional business project origin remote.
  --create-remote            Create a GitHub repo with gh and add origin.
  --repo-owner <owner>       GitHub owner/org for --create-remote.
  --repo-name <name>         GitHub repo name. Defaults to project name.
  --visibility <value>       private, public, or internal. Defaults to private.
  --push                     Commit bootstrap changes and push to origin.
  --initial-commit-message   Commit message used with --push.
  --base-url <git-url|path>  Base repository URL/path. Defaults to current origin.
  --base-branch <branch>     Base branch to clone. Defaults to master.
  --dry-run                  Print planned actions without creating files.
  --help                     Show this help.

Example:
  pnpm project:create -- \\
    --target ../acme-work \\
    --project-name acme-work \\
    --display-name "Acme Work" \\
    --create-remote \\
    --repo-owner example \\
    --push
`);
}

function ensureTargetAvailable(target) {
  if (!fs.existsSync(target)) {
    return;
  }

  const entries = fs.readdirSync(target);
  if (entries.length > 0) {
    throw new Error(`Target directory already exists and is not empty: ${target}`);
  }
}

function run(command, commandArgs) {
  execFileSync(command, commandArgs, { stdio: "inherit" });
}

function createGitHubRemote(root, options) {
  run("gh", [
    "repo",
    "create",
    options.repoFullName,
    `--${options.visibility}`,
    "--source",
    root,
    "--remote",
    "origin",
  ]);
}

function commitProjectBootstrap(root, message) {
  run("git", [
    "-C",
    root,
    "add",
    "package.json",
    "README.md",
    ".env.example",
    "PROJECT_BOOTSTRAP.md",
  ]);

  const status = execFileSync("git", ["-C", root, "status", "--short"], {
    encoding: "utf8",
  });
  if (!status.trim()) {
    return;
  }

  run("git", [
    "-C",
    root,
    "commit",
    "-m",
    message ?? "chore: 初始化业务项目脚手架",
  ]);
}

function gitRemoteUrl(remote) {
  try {
    return execFileSync("git", ["remote", "get-url", remote], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return undefined;
  }
}

function updatePackageJson(root, projectName) {
  const packageJsonPath = path.join(root, "package.json");
  if (!fs.existsSync(packageJsonPath)) {
    return;
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
  packageJson.name = projectName;
  fs.writeFileSync(`${packageJsonPath}`, `${JSON.stringify(packageJson, null, 2)}\n`);
}

function updateReadme(root, displayName) {
  const readmePath = path.join(root, "README.md");
  if (!fs.existsSync(readmePath)) {
    return;
  }

  const readme = fs.readFileSync(readmePath, "utf8");
  const nextReadme = readme.replace(/^# .+$/m, `# ${displayName}`);
  fs.writeFileSync(readmePath, nextReadme);
}

function updateEnvExample(root, displayName) {
  const envExamplePath = path.join(root, ".env.example");
  if (!fs.existsSync(envExamplePath)) {
    return;
  }

  const envExample = fs.readFileSync(envExamplePath, "utf8");
  const nextEnvExample = envExample.replace(
    /^APP_NAME=.*$/m,
    `APP_NAME="${escapeEnvValue(displayName)}"`,
  );
  fs.writeFileSync(envExamplePath, nextEnvExample);
}

function writeBootstrapPlan(root, options) {
  let githubRepoLines;
  if (options.origin && options.push) {
    githubRepoLines = [
      "## GitHub Repo",
      "",
      "`origin` is configured and the initial push was requested during project creation. Verify remotes:",
      "",
      "```bash",
      "git remote -v",
      "```",
      "",
    ];
  } else if (options.origin) {
    githubRepoLines = [
      "## GitHub Repo",
      "",
      "`origin` is configured. Verify remotes before pushing:",
      "",
      "```bash",
      "git remote -v",
      "git add package.json README.md .env.example PROJECT_BOOTSTRAP.md requirements/traceability.md",
      'git commit -m "chore: 初始化业务项目脚手架"',
      "git push -u origin codex/init-project",
      "```",
      "",
    ];
  } else {
    githubRepoLines = [
      "## GitHub Repo",
      "",
      "Create the business project repo only when you are ready to write to GitHub:",
      "",
      "```bash",
      "gh auth status",
      `gh repo create ${options.projectName} --private --source . --remote origin`,
      "git remote -v",
      "git add package.json README.md .env.example PROJECT_BOOTSTRAP.md requirements/traceability.md",
      'git commit -m "chore: 初始化业务项目脚手架"',
      "git push -u origin codex/init-project",
      "```",
      "",
      "`origin` must point to the business project repo. `upstream-base` must continue to point to the base repo.",
      "",
    ];
  }

  const lines = [
    "# Project Bootstrap",
    "",
    "## Generated Settings",
    "",
    `- Project name: \`${options.projectName}\``,
    `- Display name: ${options.displayName}`,
    `- Base URL: \`${options.baseUrl}\``,
    `- Base branch: \`${options.baseBranch}\``,
    `- Origin: ${options.origin ? `\`${options.origin}\`` : "not configured"}`,
    `- Remote created by script: ${options.createRemote ? "yes" : "no"}`,
    `- Remote visibility: ${options.createRemote ? options.visibility : "not configured"}`,
    "",
    "## First Commands",
    "",
    "```bash",
    "pnpm install",
    "docker compose up -d postgres",
    "pnpm db:migrate",
    "pnpm guard",
    "```",
    "",
    "## First Project Change",
    "",
    "```bash",
    "git switch -c codex/init-project",
    "```",
    "",
    "Create or update requirements and OpenSpec before changing business code.",
    "",
    ...githubRepoLines,
    "## Base Upgrade Remote",
    "",
    "`upstream-base` is reserved for future nobody-base-work upgrades. Do not remove it.",
    "",
    "## Base Upgrade Sync",
    "",
    "Use the base sync skill for future upgrades:",
    "",
    "```text",
    "更新底座到远端master分支的版本",
    "```",
    "",
    "Equivalent command:",
    "",
    "```bash",
    "pnpm project:sync-base -- --target-ref master",
    "```",
    "",
  ];

  fs.writeFileSync(path.join(root, "PROJECT_BOOTSTRAP.md"), lines.join("\n"));
}

function normalizePackageName(value) {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._@/-]+/g, "-")
    .replace(/\/+/g, "/")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized || "business-project";
}

function normalizeRepoName(value) {
  const unscoped = value.trim().replace(/^@[^/]+\//, "");
  const normalized = unscoped
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized || "business-project";
}

function toDisplayName(projectName) {
  return projectName
    .replace(/^@[^/]+\//, "")
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

function escapeEnvValue(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
