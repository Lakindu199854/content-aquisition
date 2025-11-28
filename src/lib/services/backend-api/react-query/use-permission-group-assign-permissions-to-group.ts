import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  PermissionGroupAssignPermissionsToGroupResponse,
  PermissionGroupAssignPermissionsToGroupParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { permissionGroupAssignPermissionsToGroup } from "../operations";

export type UsePermissionGroupAssignPermissionsToGroupVariables = Omit<
  PermissionGroupAssignPermissionsToGroupParams,
  "options"
>;

export type UsePermissionGroupAssignPermissionsToGroupArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      PermissionGroupAssignPermissionsToGroupResponse,
      TError,
      UsePermissionGroupAssignPermissionsToGroupVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["permissionGroupAssignPermissionsToGroup"] as const;

export function usePermissionGroupAssignPermissionsToGroup<TError = unknown>(
  client: Fetcher,
  args: UsePermissionGroupAssignPermissionsToGroupArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    PermissionGroupAssignPermissionsToGroupResponse,
    TError,
    UsePermissionGroupAssignPermissionsToGroupVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: permissionGroupAssignPermissionsToGroup,
  });
}
