export type KnowledgeDocumentStatus = "uploaded" | "parsed" | "chunked" | "indexed";

export type KnowledgeDocument = {
  id: string;
  title: string;
  status: KnowledgeDocumentStatus;
  fileId?: string;
};
