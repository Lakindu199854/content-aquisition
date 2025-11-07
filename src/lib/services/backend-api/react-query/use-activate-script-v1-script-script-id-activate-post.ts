import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  ActivateScriptV1ScriptScriptIdActivatePostParams,
  ActivateScriptV1ScriptScriptIdActivatePostResponse,
} from '../operations';
import { activateScriptV1ScriptScriptIdActivatePost } from '../operations';

export type UseActivateScriptV1ScriptScriptIdActivatePostVariables = Omit<
  ActivateScriptV1ScriptScriptIdActivatePostParams,
  'options'
>;

export type UseActivateScriptV1ScriptScriptIdActivatePostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ActivateScriptV1ScriptScriptIdActivatePostResponse,
      TError,
      UseActivateScriptV1ScriptScriptIdActivatePostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['activateScriptV1ScriptScriptIdActivatePost'] as const;

export function useActivateScriptV1ScriptScriptIdActivatePost<TError = unknown>(
  client: Fetcher,
  args: UseActivateScriptV1ScriptScriptIdActivatePostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ActivateScriptV1ScriptScriptIdActivatePostResponse,
    TError,
    UseActivateScriptV1ScriptScriptIdActivatePostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: activateScriptV1ScriptScriptIdActivatePost,
  });
}
