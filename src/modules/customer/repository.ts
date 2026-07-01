import { desc, eq } from "drizzle-orm";
import { db } from "@/src/framework/db/client";
import { customers } from "@/src/framework/db/schema";
import type {
  Customer,
  CustomerCreateRecord,
  CustomerListFilter,
  CustomerRepository,
} from "./types";

export const customerRepository: CustomerRepository = {
  async listCustomers(filter?: CustomerListFilter) {
    const rows = filter?.status
      ? await db
          .select()
          .from(customers)
          .where(eq(customers.status, filter.status))
          .orderBy(desc(customers.createdAt))
      : await db.select().from(customers).orderBy(desc(customers.createdAt));

    return rows.map(mapCustomerRow);
  },

  async createCustomer(record: CustomerCreateRecord) {
    const [row] = await db
      .insert(customers)
      .values({
        id: record.id,
        name: record.name,
        phone: record.phone,
        source: record.source,
        note: record.note,
        status: record.status,
      })
      .returning();

    if (!row) {
      throw new Error("Customer was not created.");
    }

    return mapCustomerRow(row);
  },
};

function mapCustomerRow(row: typeof customers.$inferSelect): Customer {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    source: row.source,
    note: row.note,
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
