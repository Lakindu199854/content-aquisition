import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  AuthGetCurrentUserResponse,
  AuthGetCurrentUserParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { authGetCurrentUser } from "../operations";

export type UseAuthGetCurrentUserParams = Omit<
  AuthGetCurrentUserParams,
  "options"
>;

export type UseAuthGetCurrentUserArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    AuthGetCurrentUserResponse,
    TError,
    TData,
    UseAuthGetCurrentUserParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["authGetCurrentUser"] as const;

export function useAuthGetCurrentUserQueryKey(
  params?: UseAuthGetCurrentUserParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useAuthGetCurrentUser<
  TData = AuthGetCurrentUserResponse,
  TError = unknown,
>(client: Fetcher, args: UseAuthGetCurrentUserArgs<TData, TError>) {
  return useFetcherQuery<
    AuthGetCurrentUserResponse,
    TError,
    TData,
    UseAuthGetCurrentUserParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: authGetCurrentUser,
  });
}
