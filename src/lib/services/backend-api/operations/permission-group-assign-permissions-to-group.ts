import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupAssignPermissionsToGroupPathParams = {
  [key: string]: unknown;

  group_id: number;
};

export type PermissionGroupAssignPermissionsToGroupBodyParams = {
  [key: string]: unknown;

  permission_ids: Array<number>;
};

export type PermissionGroupAssignPermissionsToGroupParams = Pick<
  OperationParams<
    PermissionGroupAssignPermissionsToGroupPathParams,
    never,
    PermissionGroupAssignPermissionsToGroupBodyParams
  >,
  "options" | "body" | "path"
>;

export type PermissionGroupAssignPermissionsToGroupResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;
};

export function permissionGroupAssignPermissionsToGroupUrlPath(
  params: Omit<PermissionGroupAssignPermissionsToGroupParams, "options">,
) {
  return createUrlPath<
    PermissionGroupAssignPermissionsToGroupPathParams,
    never
  >("/v1/permission-groups/{group_id}/assign-permissions", params);
}

export async function permissionGroupAssignPermissionsToGroup(
  client: Fetcher,
  params: PermissionGroupAssignPermissionsToGroupParams,
): Promise<PermissionGroupAssignPermissionsToGroupResponse> {
  const url = permissionGroupAssignPermissionsToGroupUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
