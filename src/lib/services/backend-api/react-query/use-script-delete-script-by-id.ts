import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  ScriptDeleteScriptByIdResponse,
  ScriptDeleteScriptByIdParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { scriptDeleteScriptById } from "../operations";

export type UseScriptDeleteScriptByIdVariables = Omit<
  ScriptDeleteScriptByIdParams,
  "options"
>;

export type UseScriptDeleteScriptByIdArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ScriptDeleteScriptByIdResponse,
      TError,
      UseScriptDeleteScriptByIdVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["scriptDeleteScriptById"] as const;

export function useScriptDeleteScriptById<TError = unknown>(
  client: Fetcher,
  args: UseScriptDeleteScriptByIdArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ScriptDeleteScriptByIdResponse,
    TError,
    UseScriptDeleteScriptByIdVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: scriptDeleteScriptById,
  });
}
