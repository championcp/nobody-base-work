import { createDatasetSchema, type CreateDatasetInput } from "./schema";
import type { Dataset } from "./types";

export function createDatasetDraft(input: CreateDatasetInput): Dataset {
  return createDatasetSchema.parse(input);
}

export function getDatasetModuleCapabilities() {
  return ["field_definition", "status_tracking", "publish_state"] as const;
}
