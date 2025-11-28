import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RunCheckDuplicateRunsResponse,
  RunCheckDuplicateRunsParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { runCheckDuplicateRuns } from "../operations";

export type UseRunCheckDuplicateRunsVariables = Omit<
  RunCheckDuplicateRunsParams,
  "options"
>;

export type UseRunCheckDuplicateRunsArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RunCheckDuplicateRunsResponse,
      TError,
      UseRunCheckDuplicateRunsVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["runCheckDuplicateRuns"] as const;

export function useRunCheckDuplicateRuns<TError = unknown>(
  client: Fetcher,
  args: UseRunCheckDuplicateRunsArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RunCheckDuplicateRunsResponse,
    TError,
    UseRunCheckDuplicateRunsVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: runCheckDuplicateRuns,
  });
}
