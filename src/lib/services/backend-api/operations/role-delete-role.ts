import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RoleDeleteRolePathParams = {
  [key: string]: unknown;

  role: number;
};

export type RoleDeleteRoleParams = Pick<
  OperationParams<RoleDeleteRolePathParams, never, never>,
  "options" | "path"
>;

export type RoleDeleteRoleResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: null;
};

export function roleDeleteRoleUrlPath(
  params: Omit<RoleDeleteRoleParams, "options">,
) {
  return createUrlPath<RoleDeleteRolePathParams, never>(
    "/v1/roles/{id}",
    params,
  );
}

export async function roleDeleteRole(
  client: Fetcher,
  params: RoleDeleteRoleParams,
): Promise<RoleDeleteRoleResponse> {
  const url = roleDeleteRoleUrlPath(params);

  const response = await client(url, {
    method: "DELETE",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
