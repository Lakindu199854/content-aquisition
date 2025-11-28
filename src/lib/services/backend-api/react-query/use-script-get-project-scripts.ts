import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptGetProjectScriptsResponse,
  ScriptGetProjectScriptsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptGetProjectScripts } from "../operations";

export type UseScriptGetProjectScriptsParams = Omit<
  ScriptGetProjectScriptsParams,
  "options"
>;

export type UseScriptGetProjectScriptsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptGetProjectScriptsResponse,
    TError,
    TData,
    UseScriptGetProjectScriptsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptGetProjectScripts"] as const;

export function useScriptGetProjectScriptsQueryKey(
  params?: UseScriptGetProjectScriptsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptGetProjectScripts<
  TData = ScriptGetProjectScriptsResponse,
  TError = unknown,
>(client: Fetcher, args: UseScriptGetProjectScriptsArgs<TData, TError>) {
  return useFetcherQuery<
    ScriptGetProjectScriptsResponse,
    TError,
    TData,
    UseScriptGetProjectScriptsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptGetProjectScripts,
  });
}
