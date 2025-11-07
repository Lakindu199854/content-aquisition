import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  CreateScriptScheduleApiV1ScriptStorePostParams,
  CreateScriptScheduleApiV1ScriptStorePostResponse,
} from '../operations';
import { createScriptScheduleApiV1ScriptStorePost } from '../operations';

export type UseCreateScriptScheduleApiV1ScriptStorePostVariables = Omit<
  CreateScriptScheduleApiV1ScriptStorePostParams,
  'options'
>;

export type UseCreateScriptScheduleApiV1ScriptStorePostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      CreateScriptScheduleApiV1ScriptStorePostResponse,
      TError,
      UseCreateScriptScheduleApiV1ScriptStorePostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createScriptScheduleApiV1ScriptStorePost'] as const;

export function useCreateScriptScheduleApiV1ScriptStorePost<TError = unknown>(
  client: Fetcher,
  args: UseCreateScriptScheduleApiV1ScriptStorePostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    CreateScriptScheduleApiV1ScriptStorePostResponse,
    TError,
    UseCreateScriptScheduleApiV1ScriptStorePostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createScriptScheduleApiV1ScriptStorePost,
  });
}
