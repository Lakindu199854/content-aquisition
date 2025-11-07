import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  DeactivateUserV1UserUserIdDeactivatePostParams,
  DeactivateUserV1UserUserIdDeactivatePostResponse,
} from '../operations';
import { deactivateUserV1UserUserIdDeactivatePost } from '../operations';

export type UseDeactivateUserV1UserUserIdDeactivatePostVariables = Omit<
  DeactivateUserV1UserUserIdDeactivatePostParams,
  'options'
>;

export type UseDeactivateUserV1UserUserIdDeactivatePostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      DeactivateUserV1UserUserIdDeactivatePostResponse,
      TError,
      UseDeactivateUserV1UserUserIdDeactivatePostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['deactivateUserV1UserUserIdDeactivatePost'] as const;

export function useDeactivateUserV1UserUserIdDeactivatePost<TError = unknown>(
  client: Fetcher,
  args: UseDeactivateUserV1UserUserIdDeactivatePostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    DeactivateUserV1UserUserIdDeactivatePostResponse,
    TError,
    UseDeactivateUserV1UserUserIdDeactivatePostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: deactivateUserV1UserUserIdDeactivatePost,
  });
}
