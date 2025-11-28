import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupGetAllPermissionGroupsWithPermissionsParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type PermissionGroupGetAllPermissionGroupsWithPermissionsResponse = {
  [key: string]: unknown;

  status?: string;

  data?: Array<Record<string, unknown>>;
};

export function permissionGroupGetAllPermissionGroupsWithPermissionsUrlPath(
  params: Omit<
    PermissionGroupGetAllPermissionGroupsWithPermissionsParams,
    "options"
  >,
) {
  return createUrlPath<never, never>("/v1/permission-groups", params);
}

export async function permissionGroupGetAllPermissionGroupsWithPermissions(
  client: Fetcher,
  params: PermissionGroupGetAllPermissionGroupsWithPermissionsParams,
): Promise<PermissionGroupGetAllPermissionGroupsWithPermissionsResponse> {
  const url =
    permissionGroupGetAllPermissionGroupsWithPermissionsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
