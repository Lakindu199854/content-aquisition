import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  RunGetValidatedRunStatusesByUuidsResponse,
  RunGetValidatedRunStatusesByUuidsParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { runGetValidatedRunStatusesByUuids } from "../operations";

export type UseRunGetValidatedRunStatusesByUuidsVariables = Omit<
  RunGetValidatedRunStatusesByUuidsParams,
  "options"
>;

export type UseRunGetValidatedRunStatusesByUuidsArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RunGetValidatedRunStatusesByUuidsResponse,
      TError,
      UseRunGetValidatedRunStatusesByUuidsVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["runGetValidatedRunStatusesByUuids"] as const;

export function useRunGetValidatedRunStatusesByUuids<TError = unknown>(
  client: Fetcher,
  args: UseRunGetValidatedRunStatusesByUuidsArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RunGetValidatedRunStatusesByUuidsResponse,
    TError,
    UseRunGetValidatedRunStatusesByUuidsVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: runGetValidatedRunStatusesByUuids,
  });
}
