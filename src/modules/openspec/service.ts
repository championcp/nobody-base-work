import { createOpenSpecChangeSchema, type CreateOpenSpecChangeInput } from "./schema";
import type { OpenSpecChange } from "./types";

export function createOpenSpecChange(input: CreateOpenSpecChangeInput): OpenSpecChange {
  return createOpenSpecChangeSchema.parse(input);
}

export function getOpenSpecModuleCapabilities() {
  return ["change_tracking", "spec_index", "task_status"] as const;
}
