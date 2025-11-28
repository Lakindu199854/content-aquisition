import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptGetAllScriptsListResponse,
  ScriptGetAllScriptsListParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptGetAllScriptsList } from "../operations";

export type UseScriptGetAllScriptsListParams = Omit<
  ScriptGetAllScriptsListParams,
  "options"
>;

export type UseScriptGetAllScriptsListArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptGetAllScriptsListResponse,
    TError,
    TData,
    UseScriptGetAllScriptsListParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptGetAllScriptsList"] as const;

export function useScriptGetAllScriptsListQueryKey(
  params?: UseScriptGetAllScriptsListParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptGetAllScriptsList<
  TData = ScriptGetAllScriptsListResponse,
  TError = unknown,
>(client: Fetcher, args: UseScriptGetAllScriptsListArgs<TData, TError>) {
  return useFetcherQuery<
    ScriptGetAllScriptsListResponse,
    TError,
    TData,
    UseScriptGetAllScriptsListParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptGetAllScriptsList,
  });
}
