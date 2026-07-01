import { z } from "zod";

export const createProductSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  kind: z.enum(["goods", "service", "course", "software"]),
  status: z.enum(["draft", "active", "archived"]).default("draft"),
});

export type CreateProductInput = z.input<typeof createProductSchema>;
