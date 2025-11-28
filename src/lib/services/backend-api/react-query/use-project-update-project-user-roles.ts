import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectUpdateProjectUserRolesResponse,
  ProjectUpdateProjectUserRolesParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectUpdateProjectUserRoles } from "../operations";

export type UseProjectUpdateProjectUserRolesVariables = Omit<
  ProjectUpdateProjectUserRolesParams,
  "options"
>;

export type UseProjectUpdateProjectUserRolesArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ProjectUpdateProjectUserRolesResponse,
      TError,
      UseProjectUpdateProjectUserRolesVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["projectUpdateProjectUserRoles"] as const;

export function useProjectUpdateProjectUserRoles<TError = unknown>(
  client: Fetcher,
  args: UseProjectUpdateProjectUserRolesArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectUpdateProjectUserRolesResponse,
    TError,
    UseProjectUpdateProjectUserRolesVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectUpdateProjectUserRoles,
  });
}
