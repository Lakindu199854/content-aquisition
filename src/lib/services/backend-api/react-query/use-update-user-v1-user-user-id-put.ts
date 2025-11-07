import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { UpdateUserV1UserUserIdPutParams, UpdateUserV1UserUserIdPutResponse } from '../operations';
import { updateUserV1UserUserIdPut } from '../operations';

export type UseUpdateUserV1UserUserIdPutVariables = Omit<UpdateUserV1UserUserIdPutParams, 'options'>;

export type UseUpdateUserV1UserUserIdPutArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<UpdateUserV1UserUserIdPutResponse, TError, UseUpdateUserV1UserUserIdPutVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['updateUserV1UserUserIdPut'] as const;

export function useUpdateUserV1UserUserIdPut<TError = unknown>(
  client: Fetcher,
  args: UseUpdateUserV1UserUserIdPutArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<UpdateUserV1UserUserIdPutResponse, TError, UseUpdateUserV1UserUserIdPutVariables>(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: updateUserV1UserUserIdPut,
  });
}
