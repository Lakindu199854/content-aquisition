import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  RunListAllRunsWithCountsResponse,
  RunListAllRunsWithCountsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { runListAllRunsWithCounts } from "../operations";

export type UseRunListAllRunsWithCountsParams = Omit<
  RunListAllRunsWithCountsParams,
  "options"
>;

export type UseRunListAllRunsWithCountsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    RunListAllRunsWithCountsResponse,
    TError,
    TData,
    UseRunListAllRunsWithCountsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["runListAllRunsWithCounts"] as const;

export function useRunListAllRunsWithCountsQueryKey(
  params?: UseRunListAllRunsWithCountsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useRunListAllRunsWithCounts<
  TData = RunListAllRunsWithCountsResponse,
  TError = unknown,
>(client: Fetcher, args: UseRunListAllRunsWithCountsArgs<TData, TError>) {
  return useFetcherQuery<
    RunListAllRunsWithCountsResponse,
    TError,
    TData,
    UseRunListAllRunsWithCountsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: runListAllRunsWithCounts,
  });
}
