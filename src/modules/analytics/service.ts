import {
  createAnalyticsArtifactSchema,
  type CreateAnalyticsArtifactInput,
} from "./schema";
import type { AnalyticsArtifact } from "./types";

export function createAnalyticsArtifact(
  input: CreateAnalyticsArtifactInput,
): AnalyticsArtifact {
  return createAnalyticsArtifactSchema.parse(input);
}

export function getAnalyticsModuleCapabilities() {
  return ["metric", "report", "ai_interpretation"] as const;
}
