import { z } from "zod";

export const createDatasetSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  status: z.enum(["raw", "cleaned", "modeled", "published"]).default("raw"),
  sourceId: z.string().optional(),
});

export type CreateDatasetInput = z.input<typeof createDatasetSchema>;
