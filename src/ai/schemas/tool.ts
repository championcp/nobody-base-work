import { z } from "zod";

export const aiToolNameSchema = z.enum([
  "search_knowledge",
  "analyze_dataset",
  "generate_content",
  "summarize_dashboard",
  "create_requirement_item",
]);

export type AiToolName = z.infer<typeof aiToolNameSchema>;

export const searchKnowledgeInputSchema = z.object({
  query: z.string().min(1),
  knowledgeBaseId: z.string().optional(),
});

export const analyzeDatasetInputSchema = z.object({
  datasetId: z.string().min(1),
  question: z.string().min(1),
});

export const generateContentInputSchema = z.object({
  topic: z.string().min(1),
  channel: z.string().min(1),
  tone: z.string().optional(),
});

export const summarizeDashboardInputSchema = z.object({
  dashboardId: z.string().min(1),
});

export const createRequirementItemInputSchema = z.object({
  sourceText: z.string().min(1),
  openspecChangeId: z.string().optional(),
});

export const aiToolOutputSchema = z.object({
  ok: z.boolean(),
  summary: z.string(),
  data: z.record(z.string(), z.unknown()).optional(),
  requiresHumanConfirmation: z.boolean().default(false),
});

export type AiToolOutput = z.infer<typeof aiToolOutputSchema>;
