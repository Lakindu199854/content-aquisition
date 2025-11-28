import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  SummaryGetUserSummaryResponse,
  SummaryGetUserSummaryParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { summaryGetUserSummary } from "../operations";

export type UseSummaryGetUserSummaryParams = Omit<
  SummaryGetUserSummaryParams,
  "options"
>;

export type UseSummaryGetUserSummaryArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    SummaryGetUserSummaryResponse,
    TError,
    TData,
    UseSummaryGetUserSummaryParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["summaryGetUserSummary"] as const;

export function useSummaryGetUserSummaryQueryKey(
  params?: UseSummaryGetUserSummaryParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useSummaryGetUserSummary<
  TData = SummaryGetUserSummaryResponse,
  TError = unknown,
>(client: Fetcher, args: UseSummaryGetUserSummaryArgs<TData, TError>) {
  return useFetcherQuery<
    SummaryGetUserSummaryResponse,
    TError,
    TData,
    UseSummaryGetUserSummaryParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: summaryGetUserSummary,
  });
}
