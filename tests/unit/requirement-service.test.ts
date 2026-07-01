import { describe, expect, it } from "vitest";
import { createRequirementItem } from "@/src/modules/requirement/service";

describe("createRequirementItem", () => {
  it("creates a validated requirement draft", () => {
    const item = createRequirementItem({
      code: "REQ-TEST",
      title: "测试需求",
      sourceCode: "SRC-TEST",
    });

    expect(item).toEqual({
      code: "REQ-TEST",
      title: "测试需求",
      status: "draft",
      sourceCode: "SRC-TEST",
    });
  });

  it("rejects an empty code", () => {
    expect(() =>
      createRequirementItem({
        code: "",
        title: "无效需求",
      }),
    ).toThrow();
  });
});
