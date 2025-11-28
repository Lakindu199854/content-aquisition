import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectDeleteProjectPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ProjectDeleteProjectParams = Pick<
  OperationParams<ProjectDeleteProjectPathParams, never, never>,
  "options" | "path"
>;

export type ProjectDeleteProjectResponse = {
  [key: string]: unknown;

  message?: string;
};

export function projectDeleteProjectUrlPath(
  params: Omit<ProjectDeleteProjectParams, "options">,
) {
  return createUrlPath<ProjectDeleteProjectPathParams, never>(
    "/v1/projects/{id}",
    params,
  );
}

export async function projectDeleteProject(
  client: Fetcher,
  params: ProjectDeleteProjectParams,
): Promise<ProjectDeleteProjectResponse> {
  const url = projectDeleteProjectUrlPath(params);

  const response = await client(url, {
    method: "DELETE",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
