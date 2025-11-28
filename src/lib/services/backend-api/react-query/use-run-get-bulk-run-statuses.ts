import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RunGetBulkRunStatusesResponse,
  RunGetBulkRunStatusesParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { runGetBulkRunStatuses } from "../operations";

export type UseRunGetBulkRunStatusesVariables = Omit<
  RunGetBulkRunStatusesParams,
  "options"
>;

export type UseRunGetBulkRunStatusesArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RunGetBulkRunStatusesResponse,
      TError,
      UseRunGetBulkRunStatusesVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["runGetBulkRunStatuses"] as const;

export function useRunGetBulkRunStatuses<TError = unknown>(
  client: Fetcher,
  args: UseRunGetBulkRunStatusesArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RunGetBulkRunStatusesResponse,
    TError,
    UseRunGetBulkRunStatusesVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: runGetBulkRunStatuses,
  });
}
