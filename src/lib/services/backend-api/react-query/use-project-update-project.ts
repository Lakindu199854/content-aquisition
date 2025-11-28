import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ProjectUpdateProjectResponse,
  ProjectUpdateProjectParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { projectUpdateProject } from "../operations";

export type UseProjectUpdateProjectVariables = Omit<
  ProjectUpdateProjectParams,
  "options"
>;

export type UseProjectUpdateProjectArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ProjectUpdateProjectResponse,
      TError,
      UseProjectUpdateProjectVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["projectUpdateProject"] as const;

export function useProjectUpdateProject<TError = unknown>(
  client: Fetcher,
  args: UseProjectUpdateProjectArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ProjectUpdateProjectResponse,
    TError,
    UseProjectUpdateProjectVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: projectUpdateProject,
  });
}
