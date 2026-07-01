import fs from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";

const databasePath = `./data/test-customers-api-${process.pid}.db`;

process.env.DATABASE_URL = `file:${databasePath}`;
process.env.DATABASE_PROVIDER = "sqlite";

let GET: typeof import("@/app/api/customers/route").GET;
let POST: typeof import("@/app/api/customers/route").POST;

beforeAll(async () => {
  fs.rmSync(databasePath, { force: true });
  const { sqlite } = await import("@/src/framework/db/client");
  sqlite.exec(`
    DROP TABLE IF EXISTS customers;
    CREATE TABLE customers (
      id text PRIMARY KEY NOT NULL,
      name text NOT NULL,
      phone text NOT NULL,
      source text,
      note text,
      status text DEFAULT 'lead' NOT NULL,
      metadata text,
      created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL,
      updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL
    );
    CREATE INDEX customers_phone_idx ON customers (phone);
    CREATE INDEX customers_status_idx ON customers (status);
  `);

  const route = await import("@/app/api/customers/route");
  GET = route.GET;
  POST = route.POST;
});

describe("/api/customers", () => {
  it("creates and lists customers", async () => {
    const createResponse = await POST(
      new Request("http://localhost/api/customers", {
        method: "POST",
        body: JSON.stringify({
          name: "测试客户",
          phone: "13800138000",
          source: "API 测试",
          note: "参考模块",
        }),
      }),
    );
    const createPayload = await createResponse.json();

    expect(createResponse.status).toBe(201);
    expect(createPayload.data.name).toBe("测试客户");
    expect(createPayload.data.status).toBe("lead");

    const listResponse = GET(new Request("http://localhost/api/customers"));
    const listPayload = await listResponse.json();

    expect(listResponse.status).toBe(200);
    expect(listPayload.data).toHaveLength(1);
    expect(listPayload.data[0].phone).toBe("13800138000");
  });

  it("rejects invalid create payload", async () => {
    const response = await POST(
      new Request("http://localhost/api/customers", {
        method: "POST",
        body: JSON.stringify({
          name: "",
          phone: "13800138000",
        }),
      }),
    );

    expect(response.status).toBe(400);
  });
});
