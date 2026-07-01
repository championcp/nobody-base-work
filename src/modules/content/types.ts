export type ContentStatus = "idea" | "draft" | "reviewing" | "ready" | "published";

export type ContentItem = {
  id: string;
  title: string;
  status: ContentStatus;
  channelId?: string;
};
