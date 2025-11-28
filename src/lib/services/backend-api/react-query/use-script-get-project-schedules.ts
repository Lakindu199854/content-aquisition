import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptGetProjectSchedulesResponse,
  ScriptGetProjectSchedulesParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptGetProjectSchedules } from "../operations";

export type UseScriptGetProjectSchedulesParams = Omit<
  ScriptGetProjectSchedulesParams,
  "options"
>;

export type UseScriptGetProjectSchedulesArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptGetProjectSchedulesResponse,
    TError,
    TData,
    UseScriptGetProjectSchedulesParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptGetProjectSchedules"] as const;

export function useScriptGetProjectSchedulesQueryKey(
  params?: UseScriptGetProjectSchedulesParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptGetProjectSchedules<
  TData = ScriptGetProjectSchedulesResponse,
  TError = unknown,
>(client: Fetcher, args: UseScriptGetProjectSchedulesArgs<TData, TError>) {
  return useFetcherQuery<
    ScriptGetProjectSchedulesResponse,
    TError,
    TData,
    UseScriptGetProjectSchedulesParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptGetProjectSchedules,
  });
}
