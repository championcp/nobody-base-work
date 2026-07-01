export type LlmGatewayMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmGatewayRequest = {
  messages: LlmGatewayMessage[];
  temperature?: number;
};

export type LlmGatewayResponse = {
  mode: "mock";
  content: string;
  usage: {
    inputTokens: number;
    outputTokens: number;
  };
};

export type LlmGateway = {
  generate(request: LlmGatewayRequest): Promise<LlmGatewayResponse>;
};
