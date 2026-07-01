import { createTaskItemSchema, type CreateTaskItemInput } from "./schema";
import type { TaskItem } from "./types";

export function createTaskItem(input: CreateTaskItemInput): TaskItem {
  return createTaskItemSchema.parse(input);
}

export function getTaskModuleCapabilities() {
  return ["development_task", "operation_task", "publishing_task"] as const;
}
