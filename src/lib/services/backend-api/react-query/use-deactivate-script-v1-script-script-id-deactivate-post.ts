import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  DeactivateScriptV1ScriptScriptIdDeactivatePostParams,
  DeactivateScriptV1ScriptScriptIdDeactivatePostResponse,
} from '../operations';
import { deactivateScriptV1ScriptScriptIdDeactivatePost } from '../operations';

export type UseDeactivateScriptV1ScriptScriptIdDeactivatePostVariables = Omit<
  DeactivateScriptV1ScriptScriptIdDeactivatePostParams,
  'options'
>;

export type UseDeactivateScriptV1ScriptScriptIdDeactivatePostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      DeactivateScriptV1ScriptScriptIdDeactivatePostResponse,
      TError,
      UseDeactivateScriptV1ScriptScriptIdDeactivatePostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['deactivateScriptV1ScriptScriptIdDeactivatePost'] as const;

export function useDeactivateScriptV1ScriptScriptIdDeactivatePost<TError = unknown>(
  client: Fetcher,
  args: UseDeactivateScriptV1ScriptScriptIdDeactivatePostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    DeactivateScriptV1ScriptScriptIdDeactivatePostResponse,
    TError,
    UseDeactivateScriptV1ScriptScriptIdDeactivatePostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: deactivateScriptV1ScriptScriptIdDeactivatePost,
  });
}
