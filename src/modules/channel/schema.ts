import { z } from "zod";

export const createChannelSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  platform: z.string().min(1),
  publishMode: z.enum(["manual", "semi_automatic", "api"]).default("manual"),
});

export type CreateChannelInput = z.input<typeof createChannelSchema>;
