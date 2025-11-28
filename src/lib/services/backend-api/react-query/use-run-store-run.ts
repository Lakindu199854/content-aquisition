import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type { RunStoreRunResponse, RunStoreRunParams } from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { runStoreRun } from "../operations";

export type UseRunStoreRunVariables = Omit<RunStoreRunParams, "options">;

export type UseRunStoreRunArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<RunStoreRunResponse, TError, UseRunStoreRunVariables>,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["runStoreRun"] as const;

export function useRunStoreRun<TError = unknown>(
  client: Fetcher,
  args: UseRunStoreRunArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RunStoreRunResponse,
    TError,
    UseRunStoreRunVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: runStoreRun,
  });
}
