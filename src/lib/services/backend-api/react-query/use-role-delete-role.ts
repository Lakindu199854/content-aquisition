import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RoleDeleteRoleResponse,
  RoleDeleteRoleParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { roleDeleteRole } from "../operations";

export type UseRoleDeleteRoleVariables = Omit<RoleDeleteRoleParams, "options">;

export type UseRoleDeleteRoleArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RoleDeleteRoleResponse,
      TError,
      UseRoleDeleteRoleVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["roleDeleteRole"] as const;

export function useRoleDeleteRole<TError = unknown>(
  client: Fetcher,
  args: UseRoleDeleteRoleArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RoleDeleteRoleResponse,
    TError,
    UseRoleDeleteRoleVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: roleDeleteRole,
  });
}
