import { z } from "zod";

export const humanConfirmationSchema = z.object({
  operationId: z.string().min(1),
  title: z.string().min(1),
  riskLevel: z.enum(["medium", "high"]),
  approved: z.boolean(),
});

export type HumanConfirmation = z.infer<typeof humanConfirmationSchema>;

export function requireHumanConfirmation(input: HumanConfirmation) {
  const confirmation = humanConfirmationSchema.parse(input);
  if (!confirmation.approved) {
    return {
      ok: false,
      reason: "human_confirmation_required",
      operationId: confirmation.operationId,
    };
  }

  return {
    ok: true,
    operationId: confirmation.operationId,
  };
}
