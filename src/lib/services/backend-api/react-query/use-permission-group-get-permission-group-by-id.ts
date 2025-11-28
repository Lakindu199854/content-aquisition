import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  PermissionGroupGetPermissionGroupByIdResponse,
  PermissionGroupGetPermissionGroupByIdParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { permissionGroupGetPermissionGroupById } from "../operations";

export type UsePermissionGroupGetPermissionGroupByIdParams = Omit<
  PermissionGroupGetPermissionGroupByIdParams,
  "options"
>;

export type UsePermissionGroupGetPermissionGroupByIdArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    PermissionGroupGetPermissionGroupByIdResponse,
    TError,
    TData,
    UsePermissionGroupGetPermissionGroupByIdParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["permissionGroupGetPermissionGroupById"] as const;

export function usePermissionGroupGetPermissionGroupByIdQueryKey(
  params?: UsePermissionGroupGetPermissionGroupByIdParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function usePermissionGroupGetPermissionGroupById<
  TData = PermissionGroupGetPermissionGroupByIdResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UsePermissionGroupGetPermissionGroupByIdArgs<TData, TError>,
) {
  return useFetcherQuery<
    PermissionGroupGetPermissionGroupByIdResponse,
    TError,
    TData,
    UsePermissionGroupGetPermissionGroupByIdParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: permissionGroupGetPermissionGroupById,
  });
}
