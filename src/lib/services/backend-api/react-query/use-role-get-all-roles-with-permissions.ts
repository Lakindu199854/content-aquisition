import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  RoleGetAllRolesWithPermissionsResponse,
  RoleGetAllRolesWithPermissionsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { roleGetAllRolesWithPermissions } from "../operations";

export type UseRoleGetAllRolesWithPermissionsParams = Omit<
  RoleGetAllRolesWithPermissionsParams,
  "options"
>;

export type UseRoleGetAllRolesWithPermissionsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    RoleGetAllRolesWithPermissionsResponse,
    TError,
    TData,
    UseRoleGetAllRolesWithPermissionsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["roleGetAllRolesWithPermissions"] as const;

export function useRoleGetAllRolesWithPermissionsQueryKey(
  params?: UseRoleGetAllRolesWithPermissionsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useRoleGetAllRolesWithPermissions<
  TData = RoleGetAllRolesWithPermissionsResponse,
  TError = unknown,
>(client: Fetcher, args: UseRoleGetAllRolesWithPermissionsArgs<TData, TError>) {
  return useFetcherQuery<
    RoleGetAllRolesWithPermissionsResponse,
    TError,
    TData,
    UseRoleGetAllRolesWithPermissionsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: roleGetAllRolesWithPermissions,
  });
}
