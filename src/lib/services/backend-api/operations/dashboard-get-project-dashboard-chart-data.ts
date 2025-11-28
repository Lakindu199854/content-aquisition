import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type DashboardGetProjectDashboardChartDataPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type DashboardGetProjectDashboardChartDataQueryParams = {
  [key: string]: unknown;
  /**
   * Bucket size in seconds for time aggregation
   * @default 600
   */
  frequency?: number;
  /**
   * Number of data points to return
   */
  limit?: number;
  /**
   * @format date-time
   */
  start_time?: string;
  /**
   * @format date-time
   */
  end_time?: string;
  /**
   * Enable or disable caching
   * @default true
   */
  cache?: string;
};

export type DashboardGetProjectDashboardChartDataParams = Pick<
  OperationParams<
    DashboardGetProjectDashboardChartDataPathParams,
    DashboardGetProjectDashboardChartDataQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type DashboardGetProjectDashboardChartDataResponse = {
  [key: string]: unknown;

  project?: Record<string, unknown>;

  runs?: Array<Record<string, unknown>>;
};

export function dashboardGetProjectDashboardChartDataUrlPath(
  params: Omit<DashboardGetProjectDashboardChartDataParams, "options">,
) {
  return createUrlPath<
    DashboardGetProjectDashboardChartDataPathParams,
    DashboardGetProjectDashboardChartDataQueryParams
  >("/v1/dashboard/{project_id}/chart", params);
}

export async function dashboardGetProjectDashboardChartData(
  client: Fetcher,
  params: DashboardGetProjectDashboardChartDataParams,
): Promise<DashboardGetProjectDashboardChartDataResponse> {
  const url = dashboardGetProjectDashboardChartDataUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
