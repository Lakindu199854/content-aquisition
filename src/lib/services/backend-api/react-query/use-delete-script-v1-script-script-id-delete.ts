import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  DeleteScriptV1ScriptScriptIdDeleteParams,
  DeleteScriptV1ScriptScriptIdDeleteResponse,
} from '../operations';
import { deleteScriptV1ScriptScriptIdDelete } from '../operations';

export type UseDeleteScriptV1ScriptScriptIdDeleteVariables = Omit<DeleteScriptV1ScriptScriptIdDeleteParams, 'options'>;

export type UseDeleteScriptV1ScriptScriptIdDeleteArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      DeleteScriptV1ScriptScriptIdDeleteResponse,
      TError,
      UseDeleteScriptV1ScriptScriptIdDeleteVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['deleteScriptV1ScriptScriptIdDelete'] as const;

export function useDeleteScriptV1ScriptScriptIdDelete<TError = unknown>(
  client: Fetcher,
  args: UseDeleteScriptV1ScriptScriptIdDeleteArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    DeleteScriptV1ScriptScriptIdDeleteResponse,
    TError,
    UseDeleteScriptV1ScriptScriptIdDeleteVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: deleteScriptV1ScriptScriptIdDelete,
  });
}
