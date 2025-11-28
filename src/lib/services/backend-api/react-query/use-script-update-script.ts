import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ScriptUpdateScriptResponse,
  ScriptUpdateScriptParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { scriptUpdateScript } from "../operations";

export type UseScriptUpdateScriptVariables = Omit<
  ScriptUpdateScriptParams,
  "options"
>;

export type UseScriptUpdateScriptArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ScriptUpdateScriptResponse,
      TError,
      UseScriptUpdateScriptVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["scriptUpdateScript"] as const;

export function useScriptUpdateScript<TError = unknown>(
  client: Fetcher,
  args: UseScriptUpdateScriptArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ScriptUpdateScriptResponse,
    TError,
    UseScriptUpdateScriptVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: scriptUpdateScript,
  });
}
