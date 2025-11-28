import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  UserSearchExternalUsersResponse,
  UserSearchExternalUsersParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { userSearchExternalUsers } from "../operations";

export type UseUserSearchExternalUsersParams = Omit<
  UserSearchExternalUsersParams,
  "options"
>;

export type UseUserSearchExternalUsersArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    UserSearchExternalUsersResponse,
    TError,
    TData,
    UseUserSearchExternalUsersParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["userSearchExternalUsers"] as const;

export function useUserSearchExternalUsersQueryKey(
  params?: UseUserSearchExternalUsersParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useUserSearchExternalUsers<
  TData = UserSearchExternalUsersResponse,
  TError = unknown,
>(client: Fetcher, args: UseUserSearchExternalUsersArgs<TData, TError>) {
  return useFetcherQuery<
    UserSearchExternalUsersResponse,
    TError,
    TData,
    UseUserSearchExternalUsersParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: userSearchExternalUsers,
  });
}
