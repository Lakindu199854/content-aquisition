import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  GetUserAccessibleProjectsResponse,
  GetUserAccessibleProjectsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { getUserAccessibleProjects } from "../operations";

export type UseGetUserAccessibleProjectsParams = Omit<
  GetUserAccessibleProjectsParams,
  "options"
>;

export type UseGetUserAccessibleProjectsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetUserAccessibleProjectsResponse,
    TError,
    TData,
    UseGetUserAccessibleProjectsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["getUserAccessibleProjects"] as const;

export function useGetUserAccessibleProjectsQueryKey(
  params?: UseGetUserAccessibleProjectsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetUserAccessibleProjects<
  TData = GetUserAccessibleProjectsResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetUserAccessibleProjectsArgs<TData, TError>) {
  return useFetcherQuery<
    GetUserAccessibleProjectsResponse,
    TError,
    TData,
    UseGetUserAccessibleProjectsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getUserAccessibleProjects,
  });
}
