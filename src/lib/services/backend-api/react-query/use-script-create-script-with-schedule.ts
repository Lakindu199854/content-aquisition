import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ScriptCreateScriptWithScheduleResponse,
  ScriptCreateScriptWithScheduleParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { scriptCreateScriptWithSchedule } from "../operations";

export type UseScriptCreateScriptWithScheduleVariables = Omit<
  ScriptCreateScriptWithScheduleParams,
  "options"
>;

export type UseScriptCreateScriptWithScheduleArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ScriptCreateScriptWithScheduleResponse,
      TError,
      UseScriptCreateScriptWithScheduleVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["scriptCreateScriptWithSchedule"] as const;

export function useScriptCreateScriptWithSchedule<TError = unknown>(
  client: Fetcher,
  args: UseScriptCreateScriptWithScheduleArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ScriptCreateScriptWithScheduleResponse,
    TError,
    UseScriptCreateScriptWithScheduleVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: scriptCreateScriptWithSchedule,
  });
}
