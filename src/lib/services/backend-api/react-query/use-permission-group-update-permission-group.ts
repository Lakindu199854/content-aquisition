import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  PermissionGroupUpdatePermissionGroupResponse,
  PermissionGroupUpdatePermissionGroupParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { permissionGroupUpdatePermissionGroup } from "../operations";

export type UsePermissionGroupUpdatePermissionGroupVariables = Omit<
  PermissionGroupUpdatePermissionGroupParams,
  "options"
>;

export type UsePermissionGroupUpdatePermissionGroupArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      PermissionGroupUpdatePermissionGroupResponse,
      TError,
      UsePermissionGroupUpdatePermissionGroupVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["permissionGroupUpdatePermissionGroup"] as const;

export function usePermissionGroupUpdatePermissionGroup<TError = unknown>(
  client: Fetcher,
  args: UsePermissionGroupUpdatePermissionGroupArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    PermissionGroupUpdatePermissionGroupResponse,
    TError,
    UsePermissionGroupUpdatePermissionGroupVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: permissionGroupUpdatePermissionGroup,
  });
}
