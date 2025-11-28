import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectCreateProjectResponse,
  ProjectCreateProjectParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectCreateProject } from "../operations";

export type UseProjectCreateProjectVariables = Omit<
  ProjectCreateProjectParams,
  "options"
>;

export type UseProjectCreateProjectArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ProjectCreateProjectResponse,
      TError,
      UseProjectCreateProjectVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["projectCreateProject"] as const;

export function useProjectCreateProject<TError = unknown>(
  client: Fetcher,
  args: UseProjectCreateProjectArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectCreateProjectResponse,
    TError,
    UseProjectCreateProjectVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectCreateProject,
  });
}
