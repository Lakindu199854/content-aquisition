import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectCreateProjectBodyParams = {
  [key: string]: unknown;

  name: string;

  description?: string;

  project_code?: string;

  is_active?: boolean;

  meta_data?: Array<Record<string, unknown>>;

  category_ids: Array<number>;
};

export type ProjectCreateProjectParams = Pick<
  OperationParams<never, never, ProjectCreateProjectBodyParams>,
  "options" | "body"
>;

export type ProjectCreateProjectResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Record<string, unknown>;
};

export function projectCreateProjectUrlPath(
  params: Omit<ProjectCreateProjectParams, "options">,
) {
  return createUrlPath<never, never>("/v1/projects", params);
}

export async function projectCreateProject(
  client: Fetcher,
  params: ProjectCreateProjectParams,
): Promise<ProjectCreateProjectResponse> {
  const url = projectCreateProjectUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
