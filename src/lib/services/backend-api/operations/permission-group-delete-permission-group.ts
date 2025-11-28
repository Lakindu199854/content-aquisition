import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupDeletePermissionGroupPathParams = {
  [key: string]: unknown;

  id: number;
};

export type PermissionGroupDeletePermissionGroupParams = Pick<
  OperationParams<PermissionGroupDeletePermissionGroupPathParams, never, never>,
  "options" | "path"
>;

export type PermissionGroupDeletePermissionGroupResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;
};

export function permissionGroupDeletePermissionGroupUrlPath(
  params: Omit<PermissionGroupDeletePermissionGroupParams, "options">,
) {
  return createUrlPath<PermissionGroupDeletePermissionGroupPathParams, never>(
    "/v1/permission-groups/{id}",
    params,
  );
}

export async function permissionGroupDeletePermissionGroup(
  client: Fetcher,
  params: PermissionGroupDeletePermissionGroupParams,
): Promise<PermissionGroupDeletePermissionGroupResponse> {
  const url = permissionGroupDeletePermissionGroupUrlPath(params);

  const response = await client(url, {
    method: "DELETE",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
