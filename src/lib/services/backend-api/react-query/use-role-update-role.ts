import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RoleUpdateRoleResponse,
  RoleUpdateRoleParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { roleUpdateRole } from "../operations";

export type UseRoleUpdateRoleVariables = Omit<RoleUpdateRoleParams, "options">;

export type UseRoleUpdateRoleArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RoleUpdateRoleResponse,
      TError,
      UseRoleUpdateRoleVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["roleUpdateRole"] as const;

export function useRoleUpdateRole<TError = unknown>(
  client: Fetcher,
  args: UseRoleUpdateRoleArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RoleUpdateRoleResponse,
    TError,
    UseRoleUpdateRoleVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: roleUpdateRole,
  });
}
