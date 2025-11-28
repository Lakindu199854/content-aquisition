import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunListAllRunsWithCountsQueryParams = {
  [key: string]: unknown;
  /**
   * @default 1
   */
  page?: number;
};

export type RunListAllRunsWithCountsParams = Pick<
  OperationParams<never, RunListAllRunsWithCountsQueryParams, never>,
  "options" | "query"
>;

export type RunListAllRunsWithCountsResponse = Record<string, unknown>;

export function runListAllRunsWithCountsUrlPath(
  params: Omit<RunListAllRunsWithCountsParams, "options">,
) {
  return createUrlPath<never, RunListAllRunsWithCountsQueryParams>(
    "/v1/runs",
    params,
  );
}

export async function runListAllRunsWithCounts(
  client: Fetcher,
  params: RunListAllRunsWithCountsParams,
): Promise<RunListAllRunsWithCountsResponse> {
  const url = runListAllRunsWithCountsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
