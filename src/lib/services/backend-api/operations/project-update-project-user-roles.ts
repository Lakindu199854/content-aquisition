import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectUpdateProjectUserRolesPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ProjectUpdateProjectUserRolesParams = Pick<
  OperationParams<ProjectUpdateProjectUserRolesPathParams, never, never>,
  "options" | "path"
>;

export type ProjectUpdateProjectUserRolesResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Record<string, unknown>;
};

export function projectUpdateProjectUserRolesUrlPath(
  params: Omit<ProjectUpdateProjectUserRolesParams, "options">,
) {
  return createUrlPath<ProjectUpdateProjectUserRolesPathParams, never>(
    "/v1/projects/{id}/users/roles",
    params,
  );
}

export async function projectUpdateProjectUserRoles(
  client: Fetcher,
  params: ProjectUpdateProjectUserRolesParams,
): Promise<ProjectUpdateProjectUserRolesResponse> {
  const url = projectUpdateProjectUserRolesUrlPath(params);

  const response = await client(url, {
    method: "PATCH",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
