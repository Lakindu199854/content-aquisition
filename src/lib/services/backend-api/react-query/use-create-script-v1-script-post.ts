import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { CreateScriptV1ScriptPostParams, CreateScriptV1ScriptPostResponse } from '../operations';
import { createScriptV1ScriptPost } from '../operations';

export type UseCreateScriptV1ScriptPostVariables = Omit<CreateScriptV1ScriptPostParams, 'options'>;

export type UseCreateScriptV1ScriptPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<CreateScriptV1ScriptPostResponse, TError, UseCreateScriptV1ScriptPostVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createScriptV1ScriptPost'] as const;

export function useCreateScriptV1ScriptPost<TError = unknown>(
  client: Fetcher,
  args: UseCreateScriptV1ScriptPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<CreateScriptV1ScriptPostResponse, TError, UseCreateScriptV1ScriptPostVariables>(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createScriptV1ScriptPost,
  });
}
