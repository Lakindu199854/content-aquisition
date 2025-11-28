import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RoleGetAllRolesWithPermissionsParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type RoleGetAllRolesWithPermissionsResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function roleGetAllRolesWithPermissionsUrlPath(
  params: Omit<RoleGetAllRolesWithPermissionsParams, "options">,
) {
  return createUrlPath<never, never>("/v1/roles", params);
}

export async function roleGetAllRolesWithPermissions(
  client: Fetcher,
  params: RoleGetAllRolesWithPermissionsParams,
): Promise<RoleGetAllRolesWithPermissionsResponse> {
  const url = roleGetAllRolesWithPermissionsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
