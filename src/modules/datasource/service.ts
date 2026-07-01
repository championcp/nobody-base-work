import { createDataSourceSchema, type CreateDataSourceInput } from "./schema";
import type { DataSource } from "./types";

export function createDataSourceDraft(input: CreateDataSourceInput): DataSource {
  return createDataSourceSchema.parse(input);
}

export function getDatasourceModuleCapabilities() {
  return ["excel", "csv", "json", "database", "api"] as const;
}
