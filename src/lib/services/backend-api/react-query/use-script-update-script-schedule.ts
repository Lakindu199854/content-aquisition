import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ScriptUpdateScriptScheduleResponse,
  ScriptUpdateScriptScheduleParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { scriptUpdateScriptSchedule } from "../operations";

export type UseScriptUpdateScriptScheduleVariables = Omit<
  ScriptUpdateScriptScheduleParams,
  "options"
>;

export type UseScriptUpdateScriptScheduleArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ScriptUpdateScriptScheduleResponse,
      TError,
      UseScriptUpdateScriptScheduleVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["scriptUpdateScriptSchedule"] as const;

export function useScriptUpdateScriptSchedule<TError = unknown>(
  client: Fetcher,
  args: UseScriptUpdateScriptScheduleArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ScriptUpdateScriptScheduleResponse,
    TError,
    UseScriptUpdateScriptScheduleVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: scriptUpdateScriptSchedule,
  });
}
