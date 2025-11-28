import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  RunGetFilesForRunResponse,
  RunGetFilesForRunParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { runGetFilesForRun } from "../operations";

export type UseRunGetFilesForRunParams = Omit<
  RunGetFilesForRunParams,
  "options"
>;

export type UseRunGetFilesForRunArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    RunGetFilesForRunResponse,
    TError,
    TData,
    UseRunGetFilesForRunParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["runGetFilesForRun"] as const;

export function useRunGetFilesForRunQueryKey(
  params?: UseRunGetFilesForRunParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useRunGetFilesForRun<
  TData = RunGetFilesForRunResponse,
  TError = unknown,
>(client: Fetcher, args: UseRunGetFilesForRunArgs<TData, TError>) {
  return useFetcherQuery<
    RunGetFilesForRunResponse,
    TError,
    TData,
    UseRunGetFilesForRunParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: runGetFilesForRun,
  });
}
