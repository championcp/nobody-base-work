import { z } from "zod";

export const createAnalyticsArtifactSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(["metric", "report"]),
  datasetId: z.string().optional(),
});

export type CreateAnalyticsArtifactInput = z.input<
  typeof createAnalyticsArtifactSchema
>;
