import { createChannelSchema, type CreateChannelInput } from "./schema";
import type { Channel } from "./types";

export function createChannelDraft(input: CreateChannelInput): Channel {
  return createChannelSchema.parse(input);
}

export function getChannelModuleCapabilities() {
  return ["manual_publish", "semi_automatic_publish", "api_stub"] as const;
}
