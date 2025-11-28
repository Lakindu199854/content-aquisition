import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ProjectGetProjectRolesWithPermissionsResponse,
  ProjectGetProjectRolesWithPermissionsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { projectGetProjectRolesWithPermissions } from "../operations";

export type UseProjectGetProjectRolesWithPermissionsParams = Omit<
  ProjectGetProjectRolesWithPermissionsParams,
  "options"
>;

export type UseProjectGetProjectRolesWithPermissionsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ProjectGetProjectRolesWithPermissionsResponse,
    TError,
    TData,
    UseProjectGetProjectRolesWithPermissionsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["projectGetProjectRolesWithPermissions"] as const;

export function useProjectGetProjectRolesWithPermissionsQueryKey(
  params?: UseProjectGetProjectRolesWithPermissionsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useProjectGetProjectRolesWithPermissions<
  TData = ProjectGetProjectRolesWithPermissionsResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseProjectGetProjectRolesWithPermissionsArgs<TData, TError>,
) {
  return useFetcherQuery<
    ProjectGetProjectRolesWithPermissionsResponse,
    TError,
    TData,
    UseProjectGetProjectRolesWithPermissionsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: projectGetProjectRolesWithPermissions,
  });
}
