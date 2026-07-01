export type DashboardCardType = "metric" | "chart" | "table" | "text";

export type DashboardCard = {
  id: string;
  title: string;
  type: DashboardCardType;
  dashboardId: string;
};
