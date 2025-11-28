import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectGetProjectsQueryParams = {
  [key: string]: unknown;

  is_active?: boolean;

  project_id?: number;

  search?: string;
  /**
   * @default 10
   */
  per_page?: number;
};

export type ProjectGetProjectsParams = Pick<
  OperationParams<never, ProjectGetProjectsQueryParams, never>,
  "options" | "query"
>;

export type ProjectGetProjectsResponse = {
  [key: string]: unknown;

  data?: Array<Record<string, unknown>>;

  current_page?: number;

  per_page?: number;

  total?: number;
};

export function projectGetProjectsUrlPath(
  params: Omit<ProjectGetProjectsParams, "options">,
) {
  return createUrlPath<never, ProjectGetProjectsQueryParams>(
    "/v1/projects",
    params,
  );
}

export async function projectGetProjects(
  client: Fetcher,
  params: ProjectGetProjectsParams,
): Promise<ProjectGetProjectsResponse> {
  const url = projectGetProjectsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
