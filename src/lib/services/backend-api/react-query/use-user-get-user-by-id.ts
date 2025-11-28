import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  UserGetUserByIdResponse,
  UserGetUserByIdParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { userGetUserById } from "../operations";

export type UseUserGetUserByIdParams = Omit<UserGetUserByIdParams, "options">;

export type UseUserGetUserByIdArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    UserGetUserByIdResponse,
    TError,
    TData,
    UseUserGetUserByIdParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["userGetUserById"] as const;

export function useUserGetUserByIdQueryKey(params?: UseUserGetUserByIdParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useUserGetUserById<
  TData = UserGetUserByIdResponse,
  TError = unknown,
>(client: Fetcher, args: UseUserGetUserByIdArgs<TData, TError>) {
  return useFetcherQuery<
    UserGetUserByIdResponse,
    TError,
    TData,
    UseUserGetUserByIdParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: userGetUserById,
  });
}
