import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { LogoutV1AuthLogoutPostParams, LogoutV1AuthLogoutPostResponse } from '../operations';
import { logoutV1AuthLogoutPost } from '../operations';

export type UseLogoutV1AuthLogoutPostVariables = Omit<LogoutV1AuthLogoutPostParams, 'options'>;

export type UseLogoutV1AuthLogoutPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<LogoutV1AuthLogoutPostResponse, TError, UseLogoutV1AuthLogoutPostVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['logoutV1AuthLogoutPost'] as const;

export function useLogoutV1AuthLogoutPost<TError = unknown>(
  client: Fetcher,
  args: UseLogoutV1AuthLogoutPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<LogoutV1AuthLogoutPostResponse, TError, UseLogoutV1AuthLogoutPostVariables>(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: logoutV1AuthLogoutPost,
  });
}
