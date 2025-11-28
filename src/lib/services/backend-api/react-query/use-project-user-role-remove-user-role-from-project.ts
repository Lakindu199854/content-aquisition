import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectUserRoleRemoveUserRoleFromProjectResponse,
  ProjectUserRoleRemoveUserRoleFromProjectParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectUserRoleRemoveUserRoleFromProject } from "../operations";

export type UseProjectUserRoleRemoveUserRoleFromProjectVariables = Omit<
  ProjectUserRoleRemoveUserRoleFromProjectParams,
  "options"
>;

export type UseProjectUserRoleRemoveUserRoleFromProjectArgs<TError = unknown> =
  {
    options?: Omit<
      UseMutationOptions<
        ProjectUserRoleRemoveUserRoleFromProjectResponse,
        TError,
        UseProjectUserRoleRemoveUserRoleFromProjectVariables
      >,
      "mutationKey"
    >;
  };

const MUTATION_KEY = ["projectUserRoleRemoveUserRoleFromProject"] as const;

export function useProjectUserRoleRemoveUserRoleFromProject<TError = unknown>(
  client: Fetcher,
  args: UseProjectUserRoleRemoveUserRoleFromProjectArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectUserRoleRemoveUserRoleFromProjectResponse,
    TError,
    UseProjectUserRoleRemoveUserRoleFromProjectVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectUserRoleRemoveUserRoleFromProject,
  });
}
