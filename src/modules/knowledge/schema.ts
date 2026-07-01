import { z } from "zod";

export const createKnowledgeDocumentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  status: z.enum(["uploaded", "parsed", "chunked", "indexed"]).default("uploaded"),
  fileId: z.string().optional(),
});

export type CreateKnowledgeDocumentInput = z.input<
  typeof createKnowledgeDocumentSchema
>;
