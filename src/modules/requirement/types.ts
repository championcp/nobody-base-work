export type RequirementStatus = "draft" | "reviewing" | "accepted" | "implemented";

export type RequirementItem = {
  code: string;
  title: string;
  status: RequirementStatus;
  sourceCode?: string;
  openspecChangeId?: string;
};
