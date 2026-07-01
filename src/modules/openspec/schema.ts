import { z } from "zod";

export const createOpenSpecChangeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  status: z.enum(["draft", "reviewing", "accepted", "archived"]).default("draft"),
  tasksPath: z.string().min(1),
});

export type CreateOpenSpecChangeInput = z.input<typeof createOpenSpecChangeSchema>;
