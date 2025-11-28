import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  RunGetRunByUuidResponse,
  RunGetRunByUuidParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { runGetRunByUuid } from "../operations";

export type UseRunGetRunByUuidParams = Omit<RunGetRunByUuidParams, "options">;

export type UseRunGetRunByUuidArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    RunGetRunByUuidResponse,
    TError,
    TData,
    UseRunGetRunByUuidParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["runGetRunByUuid"] as const;

export function useRunGetRunByUuidQueryKey(params?: UseRunGetRunByUuidParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useRunGetRunByUuid<
  TData = RunGetRunByUuidResponse,
  TError = unknown,
>(client: Fetcher, args: UseRunGetRunByUuidArgs<TData, TError>) {
  return useFetcherQuery<
    RunGetRunByUuidResponse,
    TError,
    TData,
    UseRunGetRunByUuidParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: runGetRunByUuid,
  });
}
