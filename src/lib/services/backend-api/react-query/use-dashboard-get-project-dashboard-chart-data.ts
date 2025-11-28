import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  DashboardGetProjectDashboardChartDataResponse,
  DashboardGetProjectDashboardChartDataParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { dashboardGetProjectDashboardChartData } from "../operations";

export type UseDashboardGetProjectDashboardChartDataParams = Omit<
  DashboardGetProjectDashboardChartDataParams,
  "options"
>;

export type UseDashboardGetProjectDashboardChartDataArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    DashboardGetProjectDashboardChartDataResponse,
    TError,
    TData,
    UseDashboardGetProjectDashboardChartDataParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["dashboardGetProjectDashboardChartData"] as const;

export function useDashboardGetProjectDashboardChartDataQueryKey(
  params?: UseDashboardGetProjectDashboardChartDataParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useDashboardGetProjectDashboardChartData<
  TData = DashboardGetProjectDashboardChartDataResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseDashboardGetProjectDashboardChartDataArgs<TData, TError>,
) {
  return useFetcherQuery<
    DashboardGetProjectDashboardChartDataResponse,
    TError,
    TData,
    UseDashboardGetProjectDashboardChartDataParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: dashboardGetProjectDashboardChartData,
  });
}
