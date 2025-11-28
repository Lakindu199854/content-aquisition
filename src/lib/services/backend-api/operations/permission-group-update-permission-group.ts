import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupUpdatePermissionGroupPathParams = {
  [key: string]: unknown;

  id: number;
};

export type PermissionGroupUpdatePermissionGroupBodyParams = {
  [key: string]: unknown;

  name?: string;

  description?: string;
};

export type PermissionGroupUpdatePermissionGroupParams = Pick<
  OperationParams<
    PermissionGroupUpdatePermissionGroupPathParams,
    never,
    PermissionGroupUpdatePermissionGroupBodyParams
  >,
  "options" | "body" | "path"
>;

export type PermissionGroupUpdatePermissionGroupResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Record<string, unknown>;
};

export function permissionGroupUpdatePermissionGroupUrlPath(
  params: Omit<PermissionGroupUpdatePermissionGroupParams, "options">,
) {
  return createUrlPath<PermissionGroupUpdatePermissionGroupPathParams, never>(
    "/v1/permission-groups/{id}",
    params,
  );
}

export async function permissionGroupUpdatePermissionGroup(
  client: Fetcher,
  params: PermissionGroupUpdatePermissionGroupParams,
): Promise<PermissionGroupUpdatePermissionGroupResponse> {
  const url = permissionGroupUpdatePermissionGroupUrlPath(params);

  const response = await client(url, {
    method: "PUT",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
