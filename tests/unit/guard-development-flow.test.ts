import { describe, expect, it } from "vitest";
import { runChecks } from "@/scripts/guard-development-flow";

describe("development flow guard", () => {
  it("passes for the current repository", () => {
    expect(runChecks().failures).toEqual([]);
  });
});
