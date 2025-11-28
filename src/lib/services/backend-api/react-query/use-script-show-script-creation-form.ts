import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ScriptShowScriptCreationFormResponse,
  ScriptShowScriptCreationFormParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { scriptShowScriptCreationForm } from "../operations";

export type UseScriptShowScriptCreationFormParams = Omit<
  ScriptShowScriptCreationFormParams,
  "options"
>;

export type UseScriptShowScriptCreationFormArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ScriptShowScriptCreationFormResponse,
    TError,
    TData,
    UseScriptShowScriptCreationFormParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["scriptShowScriptCreationForm"] as const;

export function useScriptShowScriptCreationFormQueryKey(
  params?: UseScriptShowScriptCreationFormParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useScriptShowScriptCreationForm<
  TData = ScriptShowScriptCreationFormResponse,
  TError = unknown,
>(client: Fetcher, args: UseScriptShowScriptCreationFormArgs<TData, TError>) {
  return useFetcherQuery<
    ScriptShowScriptCreationFormResponse,
    TError,
    TData,
    UseScriptShowScriptCreationFormParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: scriptShowScriptCreationForm,
  });
}
