import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  ActivateUserV1UserUserIdActivatePostParams,
  ActivateUserV1UserUserIdActivatePostResponse,
} from '../operations';
import { activateUserV1UserUserIdActivatePost } from '../operations';

export type UseActivateUserV1UserUserIdActivatePostVariables = Omit<
  ActivateUserV1UserUserIdActivatePostParams,
  'options'
>;

export type UseActivateUserV1UserUserIdActivatePostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      ActivateUserV1UserUserIdActivatePostResponse,
      TError,
      UseActivateUserV1UserUserIdActivatePostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['activateUserV1UserUserIdActivatePost'] as const;

export function useActivateUserV1UserUserIdActivatePost<TError = unknown>(
  client: Fetcher,
  args: UseActivateUserV1UserUserIdActivatePostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    ActivateUserV1UserUserIdActivatePostResponse,
    TError,
    UseActivateUserV1UserUserIdActivatePostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: activateUserV1UserUserIdActivatePost,
  });
}
