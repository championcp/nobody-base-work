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
  listCustomers(filter?: CustomerListFilter) {
    const baseQuery = db
      .select()
      .from(customers)
      .orderBy(desc(customers.createdAt));

    const rows = filter?.status
      ? baseQuery.where(eq(customers.status, filter.status)).all()
      : baseQuery.all();

    return rows.map(mapCustomerRow);
  },

  createCustomer(record: CustomerCreateRecord) {
    db.insert(customers)
      .values({
        id: record.id,
        name: record.name,
        phone: record.phone,
        source: record.source,
        note: record.note,
        status: record.status,
      })
      .run();

    const row = db.select().from(customers).where(eq(customers.id, record.id)).get();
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
