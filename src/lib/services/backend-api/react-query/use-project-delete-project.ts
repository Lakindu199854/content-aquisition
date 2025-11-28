import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectDeleteProjectResponse,
  ProjectDeleteProjectParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectDeleteProject } from "../operations";

export type UseProjectDeleteProjectVariables = Omit<
  ProjectDeleteProjectParams,
  "options"
>;

export type UseProjectDeleteProjectArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ProjectDeleteProjectResponse,
      TError,
      UseProjectDeleteProjectVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["projectDeleteProject"] as const;

export function useProjectDeleteProject<TError = unknown>(
  client: Fetcher,
  args: UseProjectDeleteProjectArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectDeleteProjectResponse,
    TError,
    UseProjectDeleteProjectVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectDeleteProject,
  });
}
