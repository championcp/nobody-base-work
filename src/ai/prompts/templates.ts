export const promptTemplates = {
  requirementExtraction:
    "Extract concise requirement items from the source text. Return draft output only.",
  dashboardSummary:
    "Summarize dashboard metrics with clear caveats. Do not invent missing data.",
  contentDraft:
    "Create a draft for manual review. Do not publish or imply publication.",
} as const;

export type PromptTemplateName = keyof typeof promptTemplates;
