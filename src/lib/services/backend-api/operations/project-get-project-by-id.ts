import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectGetProjectByIdPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ProjectGetProjectByIdParams = Pick<
  OperationParams<ProjectGetProjectByIdPathParams, never, never>,
  "options" | "path"
>;

export type ProjectGetProjectByIdResponse = {
  [key: string]: unknown;

  message?: string;

  data?: {
    [key: string]: unknown;

    project?: Record<string, unknown>;

    categories?: Array<Record<string, unknown>>;
  };
};

export function projectGetProjectByIdUrlPath(
  params: Omit<ProjectGetProjectByIdParams, "options">,
) {
  return createUrlPath<ProjectGetProjectByIdPathParams, never>(
    "/v1/projects/{id}",
    params,
  );
}

export async function projectGetProjectById(
  client: Fetcher,
  params: ProjectGetProjectByIdParams,
): Promise<ProjectGetProjectByIdResponse> {
  const url = projectGetProjectByIdUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
