import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type SummaryGetUserSummaryPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type SummaryGetUserSummaryQueryParams = {
  [key: string]: unknown;

  category?: number;

  script?: number;
  /**
   * @format date
   */
  start_date: string;
  /**
   * @format date
   */
  end_date: string;

  page?: number;

  per_page?: number;
};

export type SummaryGetUserSummaryParams = Pick<
  OperationParams<
    SummaryGetUserSummaryPathParams,
    SummaryGetUserSummaryQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type SummaryGetUserSummaryResponse = Record<string, unknown>;

export function summaryGetUserSummaryUrlPath(
  params: Omit<SummaryGetUserSummaryParams, "options">,
) {
  return createUrlPath<
    SummaryGetUserSummaryPathParams,
    SummaryGetUserSummaryQueryParams
  >("/v1/summary", params);
}

export async function summaryGetUserSummary(
  client: Fetcher,
  params: SummaryGetUserSummaryParams,
): Promise<SummaryGetUserSummaryResponse> {
  const url = summaryGetUserSummaryUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
