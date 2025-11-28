import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type { UserGetUsersResponse, UserGetUsersParams } from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { userGetUsers } from "../operations";

export type UseUserGetUsersParams = Omit<UserGetUsersParams, "options">;

export type UseUserGetUsersArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    UserGetUsersResponse,
    TError,
    TData,
    UseUserGetUsersParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["userGetUsers"] as const;

export function useUserGetUsersQueryKey(params?: UseUserGetUsersParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useUserGetUsers<TData = UserGetUsersResponse, TError = unknown>(
  client: Fetcher,
  args: UseUserGetUsersArgs<TData, TError>,
) {
  return useFetcherQuery<
    UserGetUsersResponse,
    TError,
    TData,
    UseUserGetUsersParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: userGetUsers,
  });
}
