import { z } from "zod";

export const createDataSourceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(["excel", "csv", "json", "database", "api"]),
  status: z.enum(["draft", "connected", "disabled"]).default("draft"),
});

export type CreateDataSourceInput = z.input<typeof createDataSourceSchema>;
