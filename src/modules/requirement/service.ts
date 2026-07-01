import { createRequirementItemSchema, type CreateRequirementItemInput } from "./schema";
import type { RequirementItem } from "./types";

export function createRequirementItem(input: CreateRequirementItemInput): RequirementItem {
  return createRequirementItemSchema.parse(input);
}

export function getRequirementModuleCapabilities() {
  return ["raw_source", "structured_requirement", "traceability"] as const;
}
