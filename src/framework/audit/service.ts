import { z } from "zod";

export const auditEventSchema = z.object({
  actorId: z.string().optional(),
  action: z.string().min(1),
  entityType: z.string().min(1),
  entityId: z.string().optional(),
  riskLevel: z.enum(["low", "medium", "high"]).default("low"),
  detail: z.record(z.string(), z.unknown()).optional(),
});

export type AuditEvent = z.infer<typeof auditEventSchema>;

export function createAuditEvent(input: AuditEvent) {
  return auditEventSchema.parse(input);
}
