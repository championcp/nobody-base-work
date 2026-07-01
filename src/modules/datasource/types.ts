export type DataSourceType = "excel" | "csv" | "json" | "database" | "api";

export type DataSource = {
  id: string;
  name: string;
  type: DataSourceType;
  status: "draft" | "connected" | "disabled";
};
