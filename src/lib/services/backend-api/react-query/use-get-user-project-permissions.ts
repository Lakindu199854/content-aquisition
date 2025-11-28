import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  GetUserProjectPermissionsResponse,
  GetUserProjectPermissionsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { getUserProjectPermissions } from "../operations";

export type UseGetUserProjectPermissionsParams = Omit<
  GetUserProjectPermissionsParams,
  "options"
>;

export type UseGetUserProjectPermissionsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetUserProjectPermissionsResponse,
    TError,
    TData,
    UseGetUserProjectPermissionsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["getUserProjectPermissions"] as const;

export function useGetUserProjectPermissionsQueryKey(
  params?: UseGetUserProjectPermissionsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetUserProjectPermissions<
  TData = GetUserProjectPermissionsResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetUserProjectPermissionsArgs<TData, TError>) {
  return useFetcherQuery<
    GetUserProjectPermissionsResponse,
    TError,
    TData,
    UseGetUserProjectPermissionsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getUserProjectPermissions,
  });
}
