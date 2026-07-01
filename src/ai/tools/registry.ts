import { z } from "zod";
import {
  aiToolOutputSchema,
  analyzeDatasetInputSchema,
  createRequirementItemInputSchema,
  generateContentInputSchema,
  searchKnowledgeInputSchema,
  summarizeDashboardInputSchema,
  type AiToolName,
} from "@/src/ai/schemas/tool";

export type AiToolRiskLevel = "low" | "medium" | "high";

export type AiToolDefinition = {
  name: AiToolName;
  description: string;
  inputSchema: z.ZodType;
  outputSchema: z.ZodType;
  riskLevel: AiToolRiskLevel;
  requiresHumanConfirmation: boolean;
};

export const aiToolRegistry: AiToolDefinition[] = [
  {
    name: "search_knowledge",
    description: "Search local knowledge documents through a controlled retrieval tool.",
    inputSchema: searchKnowledgeInputSchema,
    outputSchema: aiToolOutputSchema,
    riskLevel: "low",
    requiresHumanConfirmation: false,
  },
  {
    name: "analyze_dataset",
    description: "Analyze a dataset through controlled query logic.",
    inputSchema: analyzeDatasetInputSchema,
    outputSchema: aiToolOutputSchema,
    riskLevel: "medium",
    requiresHumanConfirmation: false,
  },
  {
    name: "generate_content",
    description: "Generate draft content for manual review.",
    inputSchema: generateContentInputSchema,
    outputSchema: aiToolOutputSchema,
    riskLevel: "medium",
    requiresHumanConfirmation: true,
  },
  {
    name: "summarize_dashboard",
    description: "Create a mock dashboard summary.",
    inputSchema: summarizeDashboardInputSchema,
    outputSchema: aiToolOutputSchema,
    riskLevel: "low",
    requiresHumanConfirmation: false,
  },
  {
    name: "create_requirement_item",
    description: "Extract a requirement draft from source text.",
    inputSchema: createRequirementItemInputSchema,
    outputSchema: aiToolOutputSchema,
    riskLevel: "medium",
    requiresHumanConfirmation: true,
  },
];

export function listAiTools() {
  return aiToolRegistry;
}

export function getAiToolDefinition(name: AiToolName) {
  return aiToolRegistry.find((tool) => tool.name === name);
}
