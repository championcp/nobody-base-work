import { z } from "zod";

export const createRequirementItemSchema = z.object({
  code: z.string().min(1),
  title: z.string().min(1),
  status: z
    .enum(["draft", "reviewing", "accepted", "implemented"])
    .default("draft"),
  sourceCode: z.string().optional(),
  openspecChangeId: z.string().optional(),
});

export type CreateRequirementItemInput = z.input<typeof createRequirementItemSchema>;
