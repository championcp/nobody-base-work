import { z } from "zod";

export const customerStatusSchema = z.enum(["lead", "active", "inactive"]);

export const createCustomerInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(5).max(32),
  source: z.string().trim().max(80).optional(),
  note: z.string().trim().max(500).optional(),
  status: customerStatusSchema.default("lead"),
});

export const listCustomersInputSchema = z.object({
  status: customerStatusSchema.optional(),
});

export type CreateCustomerInput = z.input<typeof createCustomerInputSchema>;
export type ListCustomersInput = z.input<typeof listCustomersInputSchema>;
