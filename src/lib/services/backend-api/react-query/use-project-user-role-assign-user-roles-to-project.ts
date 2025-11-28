import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectUserRoleAssignUserRolesToProjectResponse,
  ProjectUserRoleAssignUserRolesToProjectParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectUserRoleAssignUserRolesToProject } from "../operations";

export type UseProjectUserRoleAssignUserRolesToProjectVariables = Omit<
  ProjectUserRoleAssignUserRolesToProjectParams,
  "options"
>;

export type UseProjectUserRoleAssignUserRolesToProjectArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ProjectUserRoleAssignUserRolesToProjectResponse,
      TError,
      UseProjectUserRoleAssignUserRolesToProjectVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["projectUserRoleAssignUserRolesToProject"] as const;

export function useProjectUserRoleAssignUserRolesToProject<TError = unknown>(
  client: Fetcher,
  args: UseProjectUserRoleAssignUserRolesToProjectArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectUserRoleAssignUserRolesToProjectResponse,
    TError,
    UseProjectUserRoleAssignUserRolesToProjectVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectUserRoleAssignUserRolesToProject,
  });
}
