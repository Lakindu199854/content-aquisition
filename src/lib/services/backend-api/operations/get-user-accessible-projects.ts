import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type GetUserAccessibleProjectsParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type GetUserAccessibleProjectsResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function getUserAccessibleProjectsUrlPath(
  params: Omit<GetUserAccessibleProjectsParams, "options">,
) {
  return createUrlPath<never, never>(
    "/v1/project_permissions/user_projects",
    params,
  );
}

export async function getUserAccessibleProjects(
  client: Fetcher,
  params: GetUserAccessibleProjectsParams,
): Promise<GetUserAccessibleProjectsResponse> {
  const url = getUserAccessibleProjectsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
