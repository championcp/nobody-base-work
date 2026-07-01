import { createProductSchema, type CreateProductInput } from "./schema";
import type { Product } from "./types";

export function createProductDraft(input: CreateProductInput): Product {
  return createProductSchema.parse(input);
}

export function getProductModuleCapabilities() {
  return ["goods", "service", "course", "software"] as const;
}
