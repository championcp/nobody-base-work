export type AnalyticsArtifactType = "metric" | "report";

export type AnalyticsArtifact = {
  id: string;
  name: string;
  type: AnalyticsArtifactType;
  datasetId?: string;
};
