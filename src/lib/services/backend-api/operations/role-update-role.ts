import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RoleUpdateRolePathParams = {
  [key: string]: unknown;

  role: number;
};

export type RoleUpdateRoleBodyParams = {
  [key: string]: unknown;

  name: string;

  permissions?: Array<string>;
};

export type RoleUpdateRoleParams = Pick<
  OperationParams<RoleUpdateRolePathParams, never, RoleUpdateRoleBodyParams>,
  "options" | "body" | "path"
>;

export type RoleUpdateRoleResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Record<string, unknown>;
};

export function roleUpdateRoleUrlPath(
  params: Omit<RoleUpdateRoleParams, "options">,
) {
  return createUrlPath<RoleUpdateRolePathParams, never>(
    "/v1/roles/{id}",
    params,
  );
}

export async function roleUpdateRole(
  client: Fetcher,
  params: RoleUpdateRoleParams,
): Promise<RoleUpdateRoleResponse> {
  const url = roleUpdateRoleUrlPath(params);

  const response = await client(url, {
    method: "PUT",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
