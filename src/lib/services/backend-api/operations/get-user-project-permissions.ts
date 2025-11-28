import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type GetUserProjectPermissionsParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type GetUserProjectPermissionsResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function getUserProjectPermissionsUrlPath(
  params: Omit<GetUserProjectPermissionsParams, "options">,
) {
  return createUrlPath<never, never>(
    "/v1/users/{user_id}/projects/{project_id}/permissions",
    params,
  );
}

export async function getUserProjectPermissions(
  client: Fetcher,
  params: GetUserProjectPermissionsParams,
): Promise<GetUserProjectPermissionsResponse> {
  const url = getUserProjectPermissionsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
