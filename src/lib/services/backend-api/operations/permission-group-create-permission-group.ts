import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupCreatePermissionGroupBodyParams = {
  [key: string]: unknown;

  name: string;

  description?: string;
};

export type PermissionGroupCreatePermissionGroupParams = Pick<
  OperationParams<never, never, PermissionGroupCreatePermissionGroupBodyParams>,
  "options" | "body"
>;

export type PermissionGroupCreatePermissionGroupResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Record<string, unknown>;
};

export function permissionGroupCreatePermissionGroupUrlPath(
  params: Omit<PermissionGroupCreatePermissionGroupParams, "options">,
) {
  return createUrlPath<never, never>("/v1/permission-groups", params);
}

export async function permissionGroupCreatePermissionGroup(
  client: Fetcher,
  params: PermissionGroupCreatePermissionGroupParams,
): Promise<PermissionGroupCreatePermissionGroupResponse> {
  const url = permissionGroupCreatePermissionGroupUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
