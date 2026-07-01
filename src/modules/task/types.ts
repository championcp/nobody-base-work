export type TaskStatus = "todo" | "doing" | "blocked" | "done" | "cancelled";

export type TaskItem = {
  id: string;
  title: string;
  status: TaskStatus;
  openspecTaskRef?: string;
};
