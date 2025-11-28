import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  AuthGetLoginUrlResponse,
  AuthGetLoginUrlParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { authGetLoginUrl } from "../operations";

export type UseAuthGetLoginUrlParams = Omit<AuthGetLoginUrlParams, "options">;

export type UseAuthGetLoginUrlArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    AuthGetLoginUrlResponse,
    TError,
    TData,
    UseAuthGetLoginUrlParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["authGetLoginUrl"] as const;

export function useAuthGetLoginUrlQueryKey(params?: UseAuthGetLoginUrlParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useAuthGetLoginUrl<
  TData = AuthGetLoginUrlResponse,
  TError = unknown,
>(client: Fetcher, args: UseAuthGetLoginUrlArgs<TData, TError>) {
  return useFetcherQuery<
    AuthGetLoginUrlResponse,
    TError,
    TData,
    UseAuthGetLoginUrlParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: authGetLoginUrl,
  });
}
