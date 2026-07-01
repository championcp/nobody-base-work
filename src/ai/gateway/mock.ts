import { z } from "zod";
import type { LlmGateway, LlmGatewayRequest, LlmGatewayResponse } from "./types";

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["system", "user", "assistant"]),
        content: z.string().min(1),
      }),
    )
    .min(1),
  temperature: z.number().min(0).max(2).optional(),
});

export const mockLlmGateway: LlmGateway = {
  async generate(request: LlmGatewayRequest): Promise<LlmGatewayResponse> {
    const parsed = requestSchema.parse(request);
    const lastMessage = parsed.messages.at(-1);

    return {
      mode: "mock",
      content: `Mock response: ${lastMessage?.content ?? ""}`,
      usage: {
        inputTokens: parsed.messages.reduce(
          (total, message) => total + message.content.length,
          0,
        ),
        outputTokens: 8,
      },
    };
  },
};
