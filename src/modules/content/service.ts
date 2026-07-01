import { createContentItemSchema, type CreateContentItemInput } from "./schema";
import type { ContentItem } from "./types";

export function createContentItem(input: CreateContentItemInput): ContentItem {
  return createContentItemSchema.parse(input);
}

export function getContentModuleCapabilities() {
  return ["topic", "draft", "platform_variant", "publishing_task"] as const;
}
