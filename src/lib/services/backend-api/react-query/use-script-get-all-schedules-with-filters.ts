import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptGetAllSchedulesWithFiltersResponse,
  ScriptGetAllSchedulesWithFiltersParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptGetAllSchedulesWithFilters } from "../operations";

export type UseScriptGetAllSchedulesWithFiltersParams = Omit<
  ScriptGetAllSchedulesWithFiltersParams,
  "options"
>;

export type UseScriptGetAllSchedulesWithFiltersArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptGetAllSchedulesWithFiltersResponse,
    TError,
    TData,
    UseScriptGetAllSchedulesWithFiltersParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptGetAllSchedulesWithFilters"] as const;

export function useScriptGetAllSchedulesWithFiltersQueryKey(
  params?: UseScriptGetAllSchedulesWithFiltersParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptGetAllSchedulesWithFilters<
  TData = ScriptGetAllSchedulesWithFiltersResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseScriptGetAllSchedulesWithFiltersArgs<TData, TError>,
) {
  return useFetcherQuery<
    ScriptGetAllSchedulesWithFiltersResponse,
    TError,
    TData,
    UseScriptGetAllSchedulesWithFiltersParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptGetAllSchedulesWithFilters,
  });
}
