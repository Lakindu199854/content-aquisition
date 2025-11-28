import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectUserRoleRemoveUserRoleFromProjectPathParams = {
  [key: string]: unknown;

  project_id: number;

  user_id: number;
};

export type ProjectUserRoleRemoveUserRoleFromProjectBodyParams = {
  [key: string]: unknown;

  roles: Array<string>;
};

export type ProjectUserRoleRemoveUserRoleFromProjectParams = Pick<
  OperationParams<
    ProjectUserRoleRemoveUserRoleFromProjectPathParams,
    never,
    ProjectUserRoleRemoveUserRoleFromProjectBodyParams
  >,
  "options" | "body" | "path"
>;

export type ProjectUserRoleRemoveUserRoleFromProjectResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: null;
};

export function projectUserRoleRemoveUserRoleFromProjectUrlPath(
  params: Omit<ProjectUserRoleRemoveUserRoleFromProjectParams, "options">,
) {
  return createUrlPath<
    ProjectUserRoleRemoveUserRoleFromProjectPathParams,
    never
  >("/v1/project-user-role/{project_id}/{user_id}", params);
}

export async function projectUserRoleRemoveUserRoleFromProject(
  client: Fetcher,
  params: ProjectUserRoleRemoveUserRoleFromProjectParams,
): Promise<ProjectUserRoleRemoveUserRoleFromProjectResponse> {
  const url = projectUserRoleRemoveUserRoleFromProjectUrlPath(params);

  const response = await client(url, {
    method: "DELETE",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
