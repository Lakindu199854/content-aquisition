import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptGetScriptDetailsWithSchedulesResponse,
  ScriptGetScriptDetailsWithSchedulesParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptGetScriptDetailsWithSchedules } from "../operations";

export type UseScriptGetScriptDetailsWithSchedulesParams = Omit<
  ScriptGetScriptDetailsWithSchedulesParams,
  "options"
>;

export type UseScriptGetScriptDetailsWithSchedulesArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptGetScriptDetailsWithSchedulesResponse,
    TError,
    TData,
    UseScriptGetScriptDetailsWithSchedulesParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptGetScriptDetailsWithSchedules"] as const;

export function useScriptGetScriptDetailsWithSchedulesQueryKey(
  params?: UseScriptGetScriptDetailsWithSchedulesParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptGetScriptDetailsWithSchedules<
  TData = ScriptGetScriptDetailsWithSchedulesResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseScriptGetScriptDetailsWithSchedulesArgs<TData, TError>,
) {
  return useFetcherQuery<
    ScriptGetScriptDetailsWithSchedulesResponse,
    TError,
    TData,
    UseScriptGetScriptDetailsWithSchedulesParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptGetScriptDetailsWithSchedules,
  });
}
