import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RoleCreateRoleResponse,
  RoleCreateRoleParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { roleCreateRole } from "../operations";

export type UseRoleCreateRoleVariables = Omit<RoleCreateRoleParams, "options">;

export type UseRoleCreateRoleArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RoleCreateRoleResponse,
      TError,
      UseRoleCreateRoleVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["roleCreateRole"] as const;

export function useRoleCreateRole<TError = unknown>(
  client: Fetcher,
  args: UseRoleCreateRoleArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RoleCreateRoleResponse,
    TError,
    UseRoleCreateRoleVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: roleCreateRole,
  });
}
