import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  PermissionGroupCreatePermissionGroupResponse,
  PermissionGroupCreatePermissionGroupParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { permissionGroupCreatePermissionGroup } from "../operations";

export type UsePermissionGroupCreatePermissionGroupVariables = Omit<
  PermissionGroupCreatePermissionGroupParams,
  "options"
>;

export type UsePermissionGroupCreatePermissionGroupArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      PermissionGroupCreatePermissionGroupResponse,
      TError,
      UsePermissionGroupCreatePermissionGroupVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["permissionGroupCreatePermissionGroup"] as const;

export function usePermissionGroupCreatePermissionGroup<TError = unknown>(
  client: Fetcher,
  args: UsePermissionGroupCreatePermissionGroupArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    PermissionGroupCreatePermissionGroupResponse,
    TError,
    UsePermissionGroupCreatePermissionGroupVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: permissionGroupCreatePermissionGroup,
  });
}
