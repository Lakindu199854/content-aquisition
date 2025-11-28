import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type PermissionGroupGetPermissionGroupByIdPathParams = {
  [key: string]: unknown;

  id: number;
};

export type PermissionGroupGetPermissionGroupByIdParams = Pick<
  OperationParams<
    PermissionGroupGetPermissionGroupByIdPathParams,
    never,
    never
  >,
  "options" | "path"
>;

export type PermissionGroupGetPermissionGroupByIdResponse = {
  [key: string]: unknown;

  status?: string;

  data?: Record<string, unknown>;
};

export function permissionGroupGetPermissionGroupByIdUrlPath(
  params: Omit<PermissionGroupGetPermissionGroupByIdParams, "options">,
) {
  return createUrlPath<PermissionGroupGetPermissionGroupByIdPathParams, never>(
    "/v1/permission-groups/{id}",
    params,
  );
}

export async function permissionGroupGetPermissionGroupById(
  client: Fetcher,
  params: PermissionGroupGetPermissionGroupByIdParams,
): Promise<PermissionGroupGetPermissionGroupByIdResponse> {
  const url = permissionGroupGetPermissionGroupByIdUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
