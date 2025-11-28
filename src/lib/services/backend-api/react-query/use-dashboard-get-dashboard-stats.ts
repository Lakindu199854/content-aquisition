import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  DashboardGetDashboardStatsResponse,
  DashboardGetDashboardStatsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { dashboardGetDashboardStats } from "../operations";

export type UseDashboardGetDashboardStatsParams = Omit<
  DashboardGetDashboardStatsParams,
  "options"
>;

export type UseDashboardGetDashboardStatsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    DashboardGetDashboardStatsResponse,
    TError,
    TData,
    UseDashboardGetDashboardStatsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["dashboardGetDashboardStats"] as const;

export function useDashboardGetDashboardStatsQueryKey(
  params?: UseDashboardGetDashboardStatsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useDashboardGetDashboardStats<
  TData = DashboardGetDashboardStatsResponse,
  TError = unknown,
>(client: Fetcher, args: UseDashboardGetDashboardStatsArgs<TData, TError>) {
  return useFetcherQuery<
    DashboardGetDashboardStatsResponse,
    TError,
    TData,
    UseDashboardGetDashboardStatsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: dashboardGetDashboardStats,
  });
}
