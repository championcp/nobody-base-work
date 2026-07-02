#!/usr/bin/env node
import { execFileSync } from "node:child_process";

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
  const remote = args.remote ?? "upstream-base";
  const targetRef = args["target-ref"] ?? args.target ?? "master";
  const startBranch = args["start-branch"] ?? "master";
  const syncBranch =
    args["sync-branch"] ?? `codex/sync-base-${sanitizeBranchSegment(targetRef)}-${timestamp()}`;
  const dryRun = Boolean(args["dry-run"]);
  const pullOrigin = !args["no-pull-origin"];

  if (!String(targetRef).trim()) {
    throw new Error("--target-ref must not be empty.");
  }

  if (dryRun) {
    printPlan({ remote, targetRef, startBranch, syncBranch, pullOrigin });
    return;
  }

  ensureGitRepository();
  ensureCleanWorktree();
  ensureRemote(remote);

  run("git", ["fetch", "--tags", remote]);
  const resolvedTarget = resolveTargetRef(remote, targetRef);

  ensureLocalBranch(startBranch);
  run("git", ["switch", startBranch]);

  if (pullOrigin && remoteExists("origin") && remoteBranchExists("origin", startBranch)) {
    run("git", ["pull", "--ff-only", "origin", startBranch]);
  }

  ensureBranchAvailable(syncBranch);
  run("git", ["switch", "-c", syncBranch]);

  try {
    run("git", ["merge", "--no-edit", resolvedTarget.rev]);
  } catch {
    console.error("");
    console.error("Base sync stopped during merge. Resolve conflicts before continuing.");
    console.error("Do not run destructive cleanup unless explicitly approved.");
    console.error("");
    run("git", ["status", "--short"]);
    process.exit(1);
  }

  console.log("");
  console.log(`Base sync completed on branch ${syncBranch}.`);
  console.log(`Merged ${resolvedTarget.display} (${resolvedTarget.sha.slice(0, 12)}).`);
  console.log("");
  console.log("Next steps:");
  console.log("  pnpm db:migrate");
  console.log("  pnpm guard");
  console.log("  pnpm verify");
  console.log("  Update requirements/traceability.md");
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
    if (["dry-run", "no-pull-origin"].includes(key)) {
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
  console.log(`Sync a business project with a nobody-base-work upstream ref.

Usage:
  pnpm project:sync-base -- --target-ref <branch|tag|version|commit> [options]

Options:
  --target-ref <ref>      Base branch, tag, version, or commit ref. Defaults to master.
  --target <ref>          Alias for --target-ref.
  --remote <name>         Base remote. Defaults to upstream-base.
  --start-branch <name>   Business branch to start from. Defaults to master.
  --sync-branch <name>    Sync branch to create. Defaults to codex/sync-base-*.
  --no-pull-origin        Do not fast-forward pull origin/<start-branch>.
  --dry-run               Print the planned steps without changing branches.
  --help                  Show this help.

Examples:
  pnpm project:sync-base -- --target-ref master
  pnpm project:sync-base -- --target-ref v1.2.0
  pnpm project:sync-base -- --dry-run --target-ref master
`);
}

function printPlan(options) {
  console.log("Dry run. Planned actions:");
  console.log("- verify current directory is a Git repository");
  console.log("- verify worktree is clean");
  console.log(`- verify base remote exists: ${options.remote}`);
  console.log(`- git fetch --tags ${options.remote}`);
  console.log(`- resolve target ref: ${options.targetRef}`);
  console.log(`- git switch ${options.startBranch}`);
  if (options.pullOrigin) {
    console.log(`- git pull --ff-only origin ${options.startBranch} if origin branch exists`);
  }
  console.log(`- git switch -c ${options.syncBranch}`);
  console.log("- git merge --no-edit <resolved-base-ref>");
  console.log("- run pnpm db:migrate, pnpm guard, and pnpm verify after sync");
}

function ensureGitRepository() {
  try {
    execFileSync("git", ["rev-parse", "--show-toplevel"], { stdio: "ignore" });
  } catch {
    throw new Error("Current directory is not a Git repository.");
  }
}

function ensureCleanWorktree() {
  const status = execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" });
  if (status.trim()) {
    throw new Error("Worktree is not clean. Commit or stash changes before syncing the base.");
  }
}

function ensureRemote(remote) {
  if (!remoteExists(remote)) {
    throw new Error(`Missing base remote: ${remote}. Expected a business project with upstream-base.`);
  }
}

function remoteExists(remote) {
  try {
    execFileSync("git", ["remote", "get-url", remote], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function ensureLocalBranch(branch) {
  try {
    execFileSync("git", ["show-ref", "--verify", "--quiet", `refs/heads/${branch}`]);
  } catch {
    throw new Error(`Missing local start branch: ${branch}`);
  }
}

function remoteBranchExists(remote, branch) {
  try {
    execFileSync("git", ["rev-parse", "--verify", "--quiet", `refs/remotes/${remote}/${branch}`]);
    return true;
  } catch {
    return false;
  }
}

function ensureBranchAvailable(branch) {
  try {
    execFileSync("git", ["show-ref", "--verify", "--quiet", `refs/heads/${branch}`]);
    throw new Error(`Sync branch already exists: ${branch}`);
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Sync branch already exists")) {
      throw error;
    }
  }
}

function resolveTargetRef(remote, targetRef) {
  const candidates = targetCandidates(remote, targetRef);
  for (const candidate of candidates) {
    const resolved = revParse(candidate.verifyRev);
    if (resolved) {
      return {
        display: candidate.display,
        rev: candidate.mergeRev,
        sha: resolved,
      };
    }
  }

  throw new Error(
    `Could not resolve target ref "${targetRef}". Tried: ${candidates
      .map((candidate) => candidate.display)
      .join(", ")}`,
  );
}

function targetCandidates(remote, targetRef) {
  const trimmed = targetRef.trim();
  if (!trimmed) {
    throw new Error("--target-ref must not be empty.");
  }

  const withoutRemote = trimmed.startsWith(`${remote}/`)
    ? trimmed.slice(remote.length + 1)
    : trimmed;
  const candidates = [
    {
      display: `${remote}/${withoutRemote}`,
      verifyRev: `refs/remotes/${remote}/${withoutRemote}^{commit}`,
      mergeRev: `refs/remotes/${remote}/${withoutRemote}`,
    },
    {
      display: `tag ${trimmed}`,
      verifyRev: `refs/tags/${trimmed}^{commit}`,
      mergeRev: `refs/tags/${trimmed}`,
    },
  ];

  if (/^\d+\.\d+/.test(trimmed)) {
    candidates.push({
      display: `tag v${trimmed}`,
      verifyRev: `refs/tags/v${trimmed}^{commit}`,
      mergeRev: `refs/tags/v${trimmed}`,
    });
  }

  candidates.push({
    display: trimmed,
    verifyRev: `${trimmed}^{commit}`,
    mergeRev: trimmed,
  });

  return candidates;
}

function revParse(rev) {
  try {
    return execFileSync("git", ["rev-parse", "--verify", rev], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function run(command, commandArgs) {
  execFileSync(command, commandArgs, { stdio: "inherit" });
}

function sanitizeBranchSegment(value) {
  const normalized = value
    .replace(/^refs\/(heads|tags|remotes)\//, "")
    .replace(/^[^/]+\//, "")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return normalized || "target";
}

function timestamp() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return [
    now.getFullYear(),
    pad(now.getMonth() + 1),
    pad(now.getDate()),
    "-",
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join("");
}
