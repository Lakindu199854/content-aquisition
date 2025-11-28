import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectUpdateProjectPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ProjectUpdateProjectBodyParams = {
  [key: string]: unknown;

  name?: string;

  description?: string;

  is_active?: boolean;

  meta_data?: Array<Record<string, unknown>>;

  category_ids?: Array<number>;
};

export type ProjectUpdateProjectParams = Pick<
  OperationParams<
    ProjectUpdateProjectPathParams,
    never,
    ProjectUpdateProjectBodyParams
  >,
  "options" | "body" | "path"
>;

export type ProjectUpdateProjectResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Record<string, unknown>;
};

export function projectUpdateProjectUrlPath(
  params: Omit<ProjectUpdateProjectParams, "options">,
) {
  return createUrlPath<ProjectUpdateProjectPathParams, never>(
    "/v1/projects/{id}",
    params,
  );
}

export async function projectUpdateProject(
  client: Fetcher,
  params: ProjectUpdateProjectParams,
): Promise<ProjectUpdateProjectResponse> {
  const url = projectUpdateProjectUrlPath(params);

  const response = await client(url, {
    method: "PUT",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
