import { z } from "zod";

export const createTaskItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  status: z.enum(["todo", "doing", "blocked", "done", "cancelled"]).default("todo"),
  openspecTaskRef: z.string().optional(),
});

export type CreateTaskItemInput = z.input<typeof createTaskItemSchema>;
