import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectGetProjectRolesWithPermissionsPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type ProjectGetProjectRolesWithPermissionsParams = Pick<
  OperationParams<
    ProjectGetProjectRolesWithPermissionsPathParams,
    never,
    never
  >,
  "options" | "path"
>;

export type ProjectGetProjectRolesWithPermissionsResponse = {
  [key: string]: unknown;

  project_id?: number;

  roles?: Array<Record<string, unknown>>;
};

export function projectGetProjectRolesWithPermissionsUrlPath(
  params: Omit<ProjectGetProjectRolesWithPermissionsParams, "options">,
) {
  return createUrlPath<ProjectGetProjectRolesWithPermissionsPathParams, never>(
    "/v1/projects/{project_id}/roles",
    params,
  );
}

export async function projectGetProjectRolesWithPermissions(
  client: Fetcher,
  params: ProjectGetProjectRolesWithPermissionsParams,
): Promise<ProjectGetProjectRolesWithPermissionsResponse> {
  const url = projectGetProjectRolesWithPermissionsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
