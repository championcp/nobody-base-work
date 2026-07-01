import { z } from "zod";

export const createContentItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  status: z
    .enum(["idea", "draft", "reviewing", "ready", "published"])
    .default("idea"),
  channelId: z.string().optional(),
});

export type CreateContentItemInput = z.input<typeof createContentItemSchema>;
