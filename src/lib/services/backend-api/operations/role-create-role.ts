import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RoleCreateRoleBodyParams = {
  [key: string]: unknown;

  name: string;

  permissions?: Array<string>;
};

export type RoleCreateRoleParams = Pick<
  OperationParams<never, never, RoleCreateRoleBodyParams>,
  "options" | "body"
>;

export type RoleCreateRoleResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Record<string, unknown>;
};

export function roleCreateRoleUrlPath(
  params: Omit<RoleCreateRoleParams, "options">,
) {
  return createUrlPath<never, never>("/v1/roles/store", params);
}

export async function roleCreateRole(
  client: Fetcher,
  params: RoleCreateRoleParams,
): Promise<RoleCreateRoleResponse> {
  const url = roleCreateRoleUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
