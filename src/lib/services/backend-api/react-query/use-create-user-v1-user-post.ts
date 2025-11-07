import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { CreateUserV1UserPostParams, CreateUserV1UserPostResponse } from '../operations';
import { createUserV1UserPost } from '../operations';

export type UseCreateUserV1UserPostVariables = Omit<CreateUserV1UserPostParams, 'options'>;

export type UseCreateUserV1UserPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<CreateUserV1UserPostResponse, TError, UseCreateUserV1UserPostVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createUserV1UserPost'] as const;

export function useCreateUserV1UserPost<TError = unknown>(client: Fetcher, args: UseCreateUserV1UserPostArgs<TError>) {
  const options = args.options ?? {};
  return useFetcherMutation<CreateUserV1UserPostResponse, TError, UseCreateUserV1UserPostVariables>(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createUserV1UserPost,
  });
}
