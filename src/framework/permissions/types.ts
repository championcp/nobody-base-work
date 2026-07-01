export type PermissionAction = "read" | "create" | "update" | "delete" | "publish";

export type PermissionCheck = {
  actorId: string;
  resource: string;
  action: PermissionAction;
};
