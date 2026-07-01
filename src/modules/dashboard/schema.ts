import { z } from "zod";

export const createDashboardCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: z.enum(["metric", "chart", "table", "text"]),
  dashboardId: z.string().min(1),
});

export type CreateDashboardCardInput = z.input<typeof createDashboardCardSchema>;
