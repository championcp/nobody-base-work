import { describe, expect, it } from "vitest";
import { createCustomerService } from "@/src/modules/customer/service";
import type {
  Customer,
  CustomerCreateRecord,
  CustomerListFilter,
  CustomerRepository,
} from "@/src/modules/customer/types";

function createMemoryRepository(): CustomerRepository {
  const customers: Customer[] = [];

  return {
    async listCustomers(filter?: CustomerListFilter) {
      return filter?.status
        ? customers.filter((customer) => customer.status === filter.status)
        : customers;
    },
    async createCustomer(record: CustomerCreateRecord) {
      const now = "2026-07-01T00:00:00.000Z";
      const customer: Customer = {
        ...record,
        source: record.source ?? null,
        note: record.note ?? null,
        createdAt: now,
        updatedAt: now,
      };
      customers.unshift(customer);
      return customer;
    },
  };
}

describe("customer service", () => {
  it("creates a customer with default lead status", async () => {
    const service = createCustomerService(createMemoryRepository());

    const customer = await service.createCustomer({
      name: "张三",
      phone: "13800138000",
      source: "线下咨询",
    });

    expect(customer.name).toBe("张三");
    expect(customer.phone).toBe("13800138000");
    expect(customer.status).toBe("lead");
    expect(customer.source).toBe("线下咨询");
  });

  it("validates required customer fields", async () => {
    const service = createCustomerService(createMemoryRepository());

    await expect(
      service.createCustomer({
        name: "",
        phone: "13800138000",
      }),
    ).rejects.toThrow();
  });

  it("filters customers by status", async () => {
    const service = createCustomerService(createMemoryRepository());

    await service.createCustomer({
      name: "李四",
      phone: "13900139000",
      status: "active",
    });
    await service.createCustomer({
      name: "王五",
      phone: "13700137000",
      status: "inactive",
    });

    const customers = await service.listCustomers({ status: "active" });
    expect(customers).toHaveLength(1);
    expect(customers[0]?.name).toBe("李四");
  });
});
