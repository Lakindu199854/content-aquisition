import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  PermissionGroupDeletePermissionGroupResponse,
  PermissionGroupDeletePermissionGroupParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { permissionGroupDeletePermissionGroup } from "../operations";

export type UsePermissionGroupDeletePermissionGroupVariables = Omit<
  PermissionGroupDeletePermissionGroupParams,
  "options"
>;

export type UsePermissionGroupDeletePermissionGroupArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      PermissionGroupDeletePermissionGroupResponse,
      TError,
      UsePermissionGroupDeletePermissionGroupVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["permissionGroupDeletePermissionGroup"] as const;

export function usePermissionGroupDeletePermissionGroup<TError = unknown>(
  client: Fetcher,
  args: UsePermissionGroupDeletePermissionGroupArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    PermissionGroupDeletePermissionGroupResponse,
    TError,
    UsePermissionGroupDeletePermissionGroupVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: permissionGroupDeletePermissionGroup,
  });
}
