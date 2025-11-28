import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  PermissionGroupGetAllPermissionGroupsWithPermissionsResponse,
  PermissionGroupGetAllPermissionGroupsWithPermissionsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { permissionGroupGetAllPermissionGroupsWithPermissions } from "../operations";

export type UsePermissionGroupGetAllPermissionGroupsWithPermissionsParams =
  Omit<PermissionGroupGetAllPermissionGroupsWithPermissionsParams, "options">;

export type UsePermissionGroupGetAllPermissionGroupsWithPermissionsArgs<
  TData,
  TError,
> = Omit<
  UseFetcherQueryArgs<
    PermissionGroupGetAllPermissionGroupsWithPermissionsResponse,
    TError,
    TData,
    UsePermissionGroupGetAllPermissionGroupsWithPermissionsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = [
  "permissionGroupGetAllPermissionGroupsWithPermissions",
] as const;

export function usePermissionGroupGetAllPermissionGroupsWithPermissionsQueryKey(
  params?: UsePermissionGroupGetAllPermissionGroupsWithPermissionsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function usePermissionGroupGetAllPermissionGroupsWithPermissions<
  TData = PermissionGroupGetAllPermissionGroupsWithPermissionsResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UsePermissionGroupGetAllPermissionGroupsWithPermissionsArgs<
    TData,
    TError
  >,
) {
  return useFetcherQuery<
    PermissionGroupGetAllPermissionGroupsWithPermissionsResponse,
    TError,
    TData,
    UsePermissionGroupGetAllPermissionGroupsWithPermissionsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: permissionGroupGetAllPermissionGroupsWithPermissions,
  });
}
