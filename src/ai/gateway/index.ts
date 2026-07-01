import { env } from "@/src/framework/config/env";
import { mockLlmGateway } from "./mock";

export function getLlmGateway() {
  if (env.AI_GATEWAY_MODE === "mock") {
    return mockLlmGateway;
  }

  return mockLlmGateway;
}
