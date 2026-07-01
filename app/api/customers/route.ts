import { NextResponse } from "next/server";
import { z } from "zod";
import { customerRepository } from "@/src/modules/customer/repository";
import { createCustomerService } from "@/src/modules/customer/service";
import { createCustomerInputSchema } from "@/src/modules/customer/schema";

const service = createCustomerService(customerRepository);

const getCustomersQuerySchema = z.object({
  status: z.enum(["lead", "active", "inactive"]).optional(),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = getCustomersQuerySchema.safeParse({
    status: url.searchParams.get("status") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "invalid_query",
      },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    data: await service.listCustomers(parsed.data),
  });
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => undefined);
  const parsed = createCustomerInputSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "invalid_body",
      },
      { status: 400 },
    );
  }

  const customer = await service.createCustomer(parsed.data);

  return NextResponse.json(
    {
      ok: true,
      data: customer,
    },
    { status: 201 },
  );
}
