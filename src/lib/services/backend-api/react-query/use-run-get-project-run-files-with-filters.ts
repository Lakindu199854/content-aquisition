import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  RunGetProjectRunFilesWithFiltersResponse,
  RunGetProjectRunFilesWithFiltersParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { runGetProjectRunFilesWithFilters } from "../operations";

export type UseRunGetProjectRunFilesWithFiltersParams = Omit<
  RunGetProjectRunFilesWithFiltersParams,
  "options"
>;

export type UseRunGetProjectRunFilesWithFiltersArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    RunGetProjectRunFilesWithFiltersResponse,
    TError,
    TData,
    UseRunGetProjectRunFilesWithFiltersParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["runGetProjectRunFilesWithFilters"] as const;

export function useRunGetProjectRunFilesWithFiltersQueryKey(
  params?: UseRunGetProjectRunFilesWithFiltersParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useRunGetProjectRunFilesWithFilters<
  TData = RunGetProjectRunFilesWithFiltersResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseRunGetProjectRunFilesWithFiltersArgs<TData, TError>,
) {
  return useFetcherQuery<
    RunGetProjectRunFilesWithFiltersResponse,
    TError,
    TData,
    UseRunGetProjectRunFilesWithFiltersParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: runGetProjectRunFilesWithFilters,
  });
}
