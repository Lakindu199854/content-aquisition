import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { UpdateScriptV1ScriptScriptIdPutParams, UpdateScriptV1ScriptScriptIdPutResponse } from '../operations';
import { updateScriptV1ScriptScriptIdPut } from '../operations';

export type UseUpdateScriptV1ScriptScriptIdPutVariables = Omit<UpdateScriptV1ScriptScriptIdPutParams, 'options'>;

export type UseUpdateScriptV1ScriptScriptIdPutArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<UpdateScriptV1ScriptScriptIdPutResponse, TError, UseUpdateScriptV1ScriptScriptIdPutVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['updateScriptV1ScriptScriptIdPut'] as const;

export function useUpdateScriptV1ScriptScriptIdPut<TError = unknown>(
  client: Fetcher,
  args: UseUpdateScriptV1ScriptScriptIdPutArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UpdateScriptV1ScriptScriptIdPutResponse,
    TError,
    UseUpdateScriptV1ScriptScriptIdPutVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: updateScriptV1ScriptScriptIdPut,
  });
}
