import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
};

const metadata = text("metadata", { mode: "json" }).$type<Record<string, unknown>>();

export const projects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    status: text("status", { enum: ["active", "archived"] }).notNull().default("active"),
    description: text("description"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    slugIdx: uniqueIndex("projects_slug_idx").on(table.slug),
  }),
);

export const requirementSources = sqliteTable(
  "requirement_sources",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    projectId: text("project_id").references(() => projects.id),
    code: text("code").notNull(),
    title: text("title").notNull(),
    sourceType: text("source_type", {
      enum: ["prompt", "document", "meeting", "manual"],
    })
      .notNull()
      .default("manual"),
    content: text("content").notNull(),
    metadata,
    ...timestamps,
  },
  (table) => ({
    codeIdx: uniqueIndex("requirement_sources_code_idx").on(table.code),
    projectIdx: index("requirement_sources_project_idx").on(table.projectId),
  }),
);

export const requirements = sqliteTable(
  "requirements",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    projectId: text("project_id").references(() => projects.id),
    sourceId: text("source_id").references(() => requirementSources.id),
    code: text("code").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status", {
      enum: ["draft", "reviewing", "accepted", "implemented", "rejected"],
    })
      .notNull()
      .default("draft"),
    priority: text("priority", { enum: ["low", "medium", "high"] })
      .notNull()
      .default("medium"),
    openspecChangeId: text("openspec_change_id"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    codeIdx: uniqueIndex("requirements_code_idx").on(table.code),
    projectIdx: index("requirements_project_idx").on(table.projectId),
  }),
);

export const decisions = sqliteTable(
  "decisions",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    projectId: text("project_id").references(() => projects.id),
    code: text("code").notNull(),
    title: text("title").notNull(),
    status: text("status", { enum: ["proposed", "accepted", "superseded"] })
      .notNull()
      .default("accepted"),
    rationale: text("rationale").notNull(),
    impact: text("impact"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    codeIdx: uniqueIndex("decisions_code_idx").on(table.code),
  }),
);

export const tasks = sqliteTable(
  "tasks",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    projectId: text("project_id").references(() => projects.id),
    code: text("code").notNull(),
    title: text("title").notNull(),
    taskType: text("task_type", {
      enum: ["development", "operation", "publishing", "research"],
    })
      .notNull()
      .default("development"),
    status: text("status", {
      enum: ["todo", "doing", "blocked", "done", "cancelled"],
    })
      .notNull()
      .default("todo"),
    openspecTaskRef: text("openspec_task_ref"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    codeIdx: uniqueIndex("tasks_code_idx").on(table.code),
    statusIdx: index("tasks_status_idx").on(table.status),
  }),
);

export const files = sqliteTable(
  "files",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    projectId: text("project_id").references(() => projects.id),
    name: text("name").notNull(),
    path: text("path").notNull(),
    mimeType: text("mime_type"),
    size: integer("size"),
    checksum: text("checksum"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    pathIdx: uniqueIndex("files_path_idx").on(table.path),
  }),
);

export const customers = sqliteTable(
  "customers",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    source: text("source"),
    note: text("note"),
    status: text("status", { enum: ["lead", "active", "inactive"] })
      .notNull()
      .default("lead"),
    metadata,
    ...timestamps,
  },
  (table) => ({
    phoneIdx: index("customers_phone_idx").on(table.phone),
    statusIdx: index("customers_status_idx").on(table.status),
  }),
);

export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: text("id").primaryKey().$defaultFn(crypto.randomUUID),
    actorId: text("actor_id"),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    riskLevel: text("risk_level", { enum: ["low", "medium", "high"] })
      .notNull()
      .default("low"),
    detail: text("detail", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    actionIdx: index("audit_logs_action_idx").on(table.action),
    entityIdx: index("audit_logs_entity_idx").on(table.entityType, table.entityId),
  }),
);
