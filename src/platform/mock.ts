import { z } from "zod";
import type {
  PlatformAdapter,
  PlatformDraftInput,
  PlatformKind,
  PlatformOperationResult,
} from "./types";

const draftInputSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  publishMode: z.enum(["manual", "semi_automatic", "api"]).default("manual"),
  requireHumanConfirmation: z.boolean().default(true),
});

export function createMockPlatformAdapter(
  kind: PlatformKind = "mock",
): PlatformAdapter {
  return {
    kind,
    async getProfile() {
      return result(kind, "get_profile", "mocked", "Mock platform profile.");
    },
    async createDraft(input: PlatformDraftInput) {
      const parsed = draftInputSchema.parse(input);
      return result(
        kind,
        "create_draft",
        parsed.requireHumanConfirmation ? "requires_confirmation" : "mocked",
        "Draft operation is mocked in Foundation MVP.",
      );
    },
    async schedulePublish(input: PlatformDraftInput) {
      draftInputSchema.parse(input);
      return result(
        kind,
        "schedule_publish",
        "requires_confirmation",
        "Publishing requires human confirmation and is not executed.",
      );
    },
  };
}

export function createUnsupportedPlatformAdapter(kind: PlatformKind): PlatformAdapter {
  return {
    kind,
    async getProfile() {
      return result(kind, "get_profile", "unsupported", "Adapter is a stub.");
    },
    async createDraft() {
      return result(kind, "create_draft", "unsupported", "Adapter is a stub.");
    },
    async schedulePublish() {
      return result(
        kind,
        "schedule_publish",
        "unsupported",
        "Real platform publishing is out of scope.",
      );
    },
  };
}

function result(
  platform: PlatformKind,
  operation: PlatformOperationResult["operation"],
  status: PlatformOperationResult["status"],
  message: string,
): PlatformOperationResult {
  return {
    ok: status === "mocked",
    platform,
    operation,
    status,
    message,
  };
}
