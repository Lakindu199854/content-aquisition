import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectUserRoleAssignUserRolesToProjectPathParams = {
  [key: string]: unknown;

  project_id: number;

  user_id: number;
};

export type ProjectUserRoleAssignUserRolesToProjectBodyParams = {
  [key: string]: unknown;

  roles: Array<string>;
};

export type ProjectUserRoleAssignUserRolesToProjectParams = Pick<
  OperationParams<
    ProjectUserRoleAssignUserRolesToProjectPathParams,
    never,
    ProjectUserRoleAssignUserRolesToProjectBodyParams
  >,
  "options" | "body" | "path"
>;

export type ProjectUserRoleAssignUserRolesToProjectResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: null;
};

export function projectUserRoleAssignUserRolesToProjectUrlPath(
  params: Omit<ProjectUserRoleAssignUserRolesToProjectParams, "options">,
) {
  return createUrlPath<
    ProjectUserRoleAssignUserRolesToProjectPathParams,
    never
  >("/v1/project-user-role/{project_id}/{user_id}/assign", params);
}

export async function projectUserRoleAssignUserRolesToProject(
  client: Fetcher,
  params: ProjectUserRoleAssignUserRolesToProjectParams,
): Promise<ProjectUserRoleAssignUserRolesToProjectResponse> {
  const url = projectUserRoleAssignUserRolesToProjectUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
