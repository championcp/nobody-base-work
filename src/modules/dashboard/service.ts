import { createDashboardCardSchema, type CreateDashboardCardInput } from "./schema";
import type { DashboardCard } from "./types";

export function createDashboardCard(input: CreateDashboardCardInput): DashboardCard {
  return createDashboardCardSchema.parse(input);
}

export function getDashboardModuleCapabilities() {
  return ["dashboard_config", "chart_card", "echarts_ready"] as const;
}
