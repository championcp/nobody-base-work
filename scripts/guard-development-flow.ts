import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

type GuardCheck = {
  name: string;
  run: (root: string) => string[];
};

type GuardResult = {
  passed: boolean;
  failures: Array<{
    check: string;
    messages: string[];
  }>;
};

const ignoredDirectories = new Set([
  ".git",
  ".next",
  "coverage",
  "data",
  "node_modules",
  "playwright-report",
  "test-results",
]);

const requiredRootPaths = [
  "AGENTS.md",
  "docs/architecture.md",
  "docs/business-project-bootstrap.md",
  "docs/deployment.md",
  "docs/development.md",
  "docs/development-lifecycle.md",
  "docs/database-migrations.md",
  "docs/git-workflow.md",
  "docs/checklists/development-checklist.md",
  "docs/checklists/review-checklist.md",
  "openspec/project.md",
  "requirements/traceability.md",
  ".github/pull_request_template.md",
  "skills/nobody-base-work/SKILL.md",
  "skills/create-nobody-business-project/SKILL.md",
  "skills/create-nobody-business-project/scripts/create-business-project.mjs",
  "skills/update-nobody-business-project-base/SKILL.md",
  "skills/update-nobody-business-project-base/scripts/sync-base.mjs",
];

const requiredTemplatePaths = [
  "templates/openspec-change/proposal.md",
  "templates/openspec-change/design.md",
  "templates/openspec-change/tasks.md",
  "templates/openspec-change/specs/capability.md",
  "templates/requirement/raw.md",
  "templates/requirement/parsed.md",
  "templates/requirement/decision.md",
  "templates/requirement/traceability-row.md",
  "templates/module/types.ts.template",
  "templates/module/schema.ts.template",
  "templates/module/service.ts.template",
  "templates/module/README.md",
  "templates/api/route.ts.template",
  "templates/database/change.md",
  "templates/database/migration-verification.md",
  "templates/database/rollback.md",
  "templates/business-project/bootstrap-plan.md",
  "templates/tests/service.test.ts.template",
  "templates/tests/api.test.ts.template",
  "templates/tests/e2e.spec.ts.template",
];

const requiredPackageScripts = [
  "guard",
  "verify",
  "verify:full",
  "project:create",
  "project:sync-base",
  "db:generate",
  "db:migrate",
];

const checks: GuardCheck[] = [
  {
    name: "required governance files",
    run(root) {
      return requiredRootPaths
        .filter((requiredPath) => !exists(root, requiredPath))
        .map((missingPath) => `Missing required file: ${missingPath}`);
    },
  },
  {
    name: "package scripts",
    run(root) {
      const packageJson = readPackageJson(root);

      return requiredPackageScripts
        .filter((script) => !packageJson.scripts?.[script])
        .map((script) => `Missing package script: ${script}`);
    },
  },
  {
    name: "requirements structure",
    run(root) {
      const failures: string[] = [];
      for (const directory of ["requirements/raw", "requirements/parsed", "requirements/decisions"]) {
        if (!exists(root, directory)) {
          failures.push(`Missing requirements directory: ${directory}`);
          continue;
        }

        const files = fs
          .readdirSync(path.join(root, directory))
          .filter((file) => file.endsWith(".md"));

        if (files.length === 0) {
          failures.push(`No markdown files found in ${directory}`);
        }
      }

      const traceability = read(root, "requirements/traceability.md");
      for (const token of ["Source", "Requirement", "OpenSpec", "Tests", "Status"]) {
        if (!traceability.includes(token)) {
          failures.push(`Traceability matrix missing column or token: ${token}`);
        }
      }

      return failures;
    },
  },
  {
    name: "openspec change structure",
    run(root) {
      const changesRoot = path.join(root, "openspec/changes");
      if (!fs.existsSync(changesRoot)) {
        return ["Missing openspec/changes directory"];
      }

      return fs
        .readdirSync(changesRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .flatMap((entry) => {
          const changePath = `openspec/changes/${entry.name}`;
          const failures: string[] = [];

          for (const requiredFile of ["proposal.md", "design.md", "tasks.md"]) {
            if (!exists(root, `${changePath}/${requiredFile}`)) {
              failures.push(`${changePath} missing ${requiredFile}`);
            }
          }

          const specsPath = path.join(root, changePath, "specs");
          if (!fs.existsSync(specsPath)) {
            failures.push(`${changePath} missing specs directory`);
          } else {
            const specs = fs
              .readdirSync(specsPath)
              .filter((file) => file.endsWith(".md"));
            if (specs.length === 0) {
              failures.push(`${changePath}/specs has no markdown spec`);
            }
          }

          const tasksPath = path.join(root, changePath, "tasks.md");
          if (fs.existsSync(tasksPath)) {
            const tasks = fs.readFileSync(tasksPath, "utf8");
            if (!tasks.includes("- [")) {
              failures.push(`${changePath}/tasks.md has no checklist task`);
            }
          }

          return failures;
        });
    },
  },
  {
    name: "module skeletons",
    run(root) {
      const modulesRoot = path.join(root, "src/modules");
      if (!fs.existsSync(modulesRoot)) {
        return ["Missing src/modules directory"];
      }

      return fs
        .readdirSync(modulesRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .flatMap((entry) => {
          const modulePath = `src/modules/${entry.name}`;
          return ["types.ts", "schema.ts", "service.ts", "README.md"]
            .filter((file) => !exists(root, `${modulePath}/${file}`))
            .map((file) => `${modulePath} missing ${file}`);
        });
    },
  },
  {
    name: "api routes use zod",
    run(root) {
      return walk(path.join(root, "app/api"))
        .filter((file) => file.endsWith("/route.ts"))
        .flatMap((file) => {
          const source = fs.readFileSync(file, "utf8");
          if (!source.includes("zod") || !source.match(/\.(parse|safeParse)\(/)) {
            return [`${relative(root, file)} must use Zod parse or safeParse`];
          }
          return [];
        });
    },
  },
  {
    name: "ui layers do not import database",
    run(root) {
      const files = [
        ...walk(path.join(root, "app")).filter(isSourceFile),
        ...walk(path.join(root, "src/components")).filter(isSourceFile),
      ];

      return files.flatMap((file) => {
        const source = fs.readFileSync(file, "utf8");
        const blockedImports = [
          "@/src/framework/db",
          "src/framework/db",
          "drizzle-orm",
          "drizzle-orm/postgres-js",
          "postgres",
          "better-sqlite3",
        ];

        const matched = blockedImports.find((blocked) => importsModule(source, blocked));
        return matched
          ? [`${relative(root, file)} imports forbidden UI-layer dependency: ${matched}`]
          : [];
      });
    },
  },
  {
    name: "postgresql database governance",
    run(root) {
      const failures: string[] = [];
      const packageJson = readPackageJson(root);
      const directDependencies = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies,
        ...packageJson.optionalDependencies,
      };

      if (!packageJson.dependencies?.postgres) {
        failures.push("package.json must include postgres as the PostgreSQL driver dependency");
      }

      if (directDependencies["better-sqlite3"]) {
        failures.push("package.json must not include better-sqlite3 in direct dependencies");
      }

      const drizzleConfig = read(root, "drizzle.config.ts");
      if (!drizzleConfig.includes('dialect: "postgresql"')) {
        failures.push("drizzle.config.ts must use dialect: \"postgresql\"");
      }

      const envExample = read(root, ".env.example");
      if (!envExample.includes("DATABASE_PROVIDER=postgres")) {
        failures.push(".env.example must set DATABASE_PROVIDER=postgres");
      }
      if (!/^DATABASE_URL=postgres:\/\//m.test(envExample)) {
        failures.push(".env.example must use a PostgreSQL DATABASE_URL");
      }

      const schema = read(root, "src/framework/db/schema.ts");
      if (!schema.includes("pgTable")) {
        failures.push("src/framework/db/schema.ts must use pgTable");
      }
      for (const forbidden of ["sqliteTable", "drizzle-orm/sqlite-core"]) {
        if (schema.includes(forbidden)) {
          failures.push(`src/framework/db/schema.ts must not use ${forbidden}`);
        }
      }

      const client = read(root, "src/framework/db/client.ts");
      if (!client.includes("drizzle-orm/postgres-js")) {
        failures.push("src/framework/db/client.ts must use drizzle-orm/postgres-js");
      }
      for (const forbidden of ["better-sqlite3", "drizzle-orm/better-sqlite3"]) {
        if (client.includes(forbidden)) {
          failures.push(`src/framework/db/client.ts must not use ${forbidden}`);
        }
      }

      if (!exists(root, "drizzle/meta/_journal.json")) {
        failures.push("drizzle/meta/_journal.json is required for migration version tracking");
      }

      const drizzleRoot = path.join(root, "drizzle");
      const migrationFiles = fs.existsSync(drizzleRoot)
        ? fs.readdirSync(drizzleRoot).filter((file) => file.endsWith(".sql"))
        : [];
      if (migrationFiles.length === 0) {
        failures.push("drizzle/ must contain at least one committed migration SQL file");
      }

      return failures;
    },
  },
  {
    name: "template structure",
    run(root) {
      return requiredTemplatePaths
        .filter((requiredPath) => !exists(root, requiredPath))
        .map((missingPath) => `Missing template file: ${missingPath}`);
    },
  },
];

export function runChecks(root = process.cwd()): GuardResult {
  const failures = checks
    .map((check) => ({
      check: check.name,
      messages: check.run(root),
    }))
    .filter((result) => result.messages.length > 0);

  return {
    passed: failures.length === 0,
    failures,
  };
}

type PackageJson = {
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
};

function readPackageJson(root: string) {
  return JSON.parse(read(root, "package.json")) as PackageJson;
}

function exists(root: string, relativePath: string) {
  return fs.existsSync(path.join(root, relativePath));
}

function read(root: string, relativePath: string) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function walk(rootPath: string): string[] {
  if (!fs.existsSync(rootPath)) {
    return [];
  }

  const entries = fs.readdirSync(rootPath, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const entryPath = path.join(rootPath, entry.name);
    if (entry.isDirectory()) {
      if (ignoredDirectories.has(entry.name)) {
        return [];
      }
      return walk(entryPath);
    }
    return [entryPath];
  });
}

function isSourceFile(file: string) {
  return file.endsWith(".ts") || file.endsWith(".tsx");
}

function importsModule(source: string, moduleName: string) {
  const escaped = escapeRegExp(moduleName);
  return [
    new RegExp(`from\\s+["']${escaped}(?:/[^"']*)?["']`),
    new RegExp(`import\\s*\\(\\s*["']${escaped}(?:/[^"']*)?["']\\s*\\)`),
    new RegExp(`require\\s*\\(\\s*["']${escaped}(?:/[^"']*)?["']\\s*\\)`),
  ].some((pattern) => pattern.test(source));
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function relative(root: string, file: string) {
  return path.relative(root, file);
}

function printResult(result: GuardResult) {
  if (result.passed) {
    console.log("Development flow guard passed.");
    return;
  }

  console.error("Development flow guard failed.");
  for (const failure of result.failures) {
    console.error(`\n[${failure.check}]`);
    for (const message of failure.messages) {
      console.error(`- ${message}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = runChecks();
  printResult(result);
  process.exit(result.passed ? 0 : 1);
}
