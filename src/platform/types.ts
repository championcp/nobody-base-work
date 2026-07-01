export type PlatformKind =
  | "mock"
  | "wechat_official"
  | "wechat_mini"
  | "alipay_mini"
  | "dingtalk";

export type PlatformPublishMode = "manual" | "semi_automatic" | "api";

export type PlatformDraftInput = {
  title: string;
  content: string;
  publishMode?: PlatformPublishMode;
  requireHumanConfirmation?: boolean;
};

export type PlatformOperationResult = {
  ok: boolean;
  platform: PlatformKind;
  operation: "create_draft" | "schedule_publish" | "get_profile";
  externalId?: string;
  status: "mocked" | "unsupported" | "requires_confirmation";
  message: string;
};

export type PlatformAdapter = {
  kind: PlatformKind;
  getProfile(): Promise<PlatformOperationResult>;
  createDraft(input: PlatformDraftInput): Promise<PlatformOperationResult>;
  schedulePublish(input: PlatformDraftInput): Promise<PlatformOperationResult>;
};
