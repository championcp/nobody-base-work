import {
  createCustomerInputSchema,
  listCustomersInputSchema,
  type CreateCustomerInput,
  type ListCustomersInput,
} from "./schema";
import type { CustomerRepository } from "./types";

export function createCustomerService(repository: CustomerRepository) {
  return {
    async listCustomers(input: ListCustomersInput = {}) {
      const filter = listCustomersInputSchema.parse(input);
      return repository.listCustomers(filter);
    },

    async createCustomer(input: CreateCustomerInput) {
      const customer = createCustomerInputSchema.parse(input);
      return repository.createCustomer({
        id: crypto.randomUUID(),
        ...customer,
      });
    },
  };
}
