import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type DashboardGetDashboardStatsPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type DashboardGetDashboardStatsQueryParams = {
  [key: string]: unknown;
  /**
   * @format date
   */
  start_time?: string;
  /**
   * @format date
   */
  end_time?: string;

  date_range?: "today" | "yesterday" | "weekly" | "monthly" | "yearly";
};

export type DashboardGetDashboardStatsParams = Pick<
  OperationParams<
    DashboardGetDashboardStatsPathParams,
    DashboardGetDashboardStatsQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type DashboardGetDashboardStatsResponse = {
  [key: string]: unknown;

  status?: string;

  data?: Record<string, unknown>;
};

export function dashboardGetDashboardStatsUrlPath(
  params: Omit<DashboardGetDashboardStatsParams, "options">,
) {
  return createUrlPath<
    DashboardGetDashboardStatsPathParams,
    DashboardGetDashboardStatsQueryParams
  >("/v1/dashboard", params);
}

export async function dashboardGetDashboardStats(
  client: Fetcher,
  params: DashboardGetDashboardStatsParams,
): Promise<DashboardGetDashboardStatsResponse> {
  const url = dashboardGetDashboardStatsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
