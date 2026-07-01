export type DatasetStatus = "raw" | "cleaned" | "modeled" | "published";

export type Dataset = {
  id: string;
  name: string;
  status: DatasetStatus;
  sourceId?: string;
};
