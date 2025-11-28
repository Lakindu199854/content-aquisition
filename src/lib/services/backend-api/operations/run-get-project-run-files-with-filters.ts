import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunGetProjectRunFilesWithFiltersPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type RunGetProjectRunFilesWithFiltersQueryParams = {
  [key: string]: unknown;
  /**
   * @format uuid
   */
  file_id?: string;

  status?: number;

  search?: string;

  script_id?: number;
  /**
   * @format date
   */
  start_date?: string;
  /**
   * @format date
   */
  end_date?: string;
  /**
   * @default 1
   */
  page?: number;
  /**
   * @default 10
   */
  per_page?: number;
};

export type RunGetProjectRunFilesWithFiltersParams = Pick<
  OperationParams<
    RunGetProjectRunFilesWithFiltersPathParams,
    RunGetProjectRunFilesWithFiltersQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type RunGetProjectRunFilesWithFiltersResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Record<string, unknown>;
};

export function runGetProjectRunFilesWithFiltersUrlPath(
  params: Omit<RunGetProjectRunFilesWithFiltersParams, "options">,
) {
  return createUrlPath<
    RunGetProjectRunFilesWithFiltersPathParams,
    RunGetProjectRunFilesWithFiltersQueryParams
  >("/v1/projects/{project_id}/run-files", params);
}

export async function runGetProjectRunFilesWithFilters(
  client: Fetcher,
  params: RunGetProjectRunFilesWithFiltersParams,
): Promise<RunGetProjectRunFilesWithFiltersResponse> {
  const url = runGetProjectRunFilesWithFiltersUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
