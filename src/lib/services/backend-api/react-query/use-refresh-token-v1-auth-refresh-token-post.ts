import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  RefreshTokenV1AuthRefreshTokenPostParams,
  RefreshTokenV1AuthRefreshTokenPostResponse,
} from '../operations';
import { refreshTokenV1AuthRefreshTokenPost } from '../operations';

export type UseRefreshTokenV1AuthRefreshTokenPostVariables = Omit<RefreshTokenV1AuthRefreshTokenPostParams, 'options'>;

export type UseRefreshTokenV1AuthRefreshTokenPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      RefreshTokenV1AuthRefreshTokenPostResponse,
      TError,
      UseRefreshTokenV1AuthRefreshTokenPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['refreshTokenV1AuthRefreshTokenPost'] as const;

export function useRefreshTokenV1AuthRefreshTokenPost<TError = unknown>(
  client: Fetcher,
  args: UseRefreshTokenV1AuthRefreshTokenPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    RefreshTokenV1AuthRefreshTokenPostResponse,
    TError,
    UseRefreshTokenV1AuthRefreshTokenPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: refreshTokenV1AuthRefreshTokenPost,
  });
}
