import { execFileSync } from "node:child_process";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

process.env.DATABASE_PROVIDER = "postgres";
process.env.DATABASE_URL ??= "postgres://nobody:nobody@localhost:5432/nobody_base_work";

let GET: typeof import("@/app/api/customers/route").GET;
let POST: typeof import("@/app/api/customers/route").POST;
let postgresClient: typeof import("@/src/framework/db/client").postgresClient;

beforeAll(async () => {
  execFileSync("docker", ["compose", "up", "-d", "postgres"], { stdio: "ignore" });
  execFileSync("pnpm", ["db:migrate"], { stdio: "ignore" });

  const client = await import("@/src/framework/db/client");
  postgresClient = client.postgresClient;
  const route = await import("@/app/api/customers/route");
  GET = route.GET;
  POST = route.POST;
});

beforeEach(async () => {
  await postgresClient`DELETE FROM customers`;
});

afterAll(async () => {
  await postgresClient.end({ timeout: 1 });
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

    const listResponse = await GET(new Request("http://localhost/api/customers"));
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
