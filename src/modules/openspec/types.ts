export type OpenSpecChangeStatus = "draft" | "reviewing" | "accepted" | "archived";

export type OpenSpecChange = {
  id: string;
  title: string;
  status: OpenSpecChangeStatus;
  tasksPath: string;
};
