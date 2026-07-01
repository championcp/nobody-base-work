export type ChannelPublishMode = "manual" | "semi_automatic" | "api";

export type Channel = {
  id: string;
  name: string;
  platform: string;
  publishMode: ChannelPublishMode;
};
