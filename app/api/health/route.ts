import { NextResponse } from "next/server";
import { z } from "zod";

const healthResponseSchema = z.object({
  ok: z.literal(true),
  service: z.literal("nobody-base-work"),
  mode: z.literal("foundation"),
});

export function GET() {
  const payload = healthResponseSchema.parse({
    ok: true,
    service: "nobody-base-work",
    mode: "foundation",
  });

  return NextResponse.json(payload);
}
