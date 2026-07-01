import {
  createKnowledgeDocumentSchema,
  type CreateKnowledgeDocumentInput,
} from "./schema";
import type { KnowledgeDocument } from "./types";

export function createKnowledgeDocument(
  input: CreateKnowledgeDocumentInput,
): KnowledgeDocument {
  return createKnowledgeDocumentSchema.parse(input);
}

export function getKnowledgeModuleCapabilities() {
  return ["document", "chunk", "retrieval_placeholder"] as const;
}
