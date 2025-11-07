import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { DeleteUserV1UserUserIdDeleteParams, DeleteUserV1UserUserIdDeleteResponse } from '../operations';
import { deleteUserV1UserUserIdDelete } from '../operations';

export type UseDeleteUserV1UserUserIdDeleteVariables = Omit<DeleteUserV1UserUserIdDeleteParams, 'options'>;

export type UseDeleteUserV1UserUserIdDeleteArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<DeleteUserV1UserUserIdDeleteResponse, TError, UseDeleteUserV1UserUserIdDeleteVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['deleteUserV1UserUserIdDelete'] as const;

export function useDeleteUserV1UserUserIdDelete<TError = unknown>(
  client: Fetcher,
  args: UseDeleteUserV1UserUserIdDeleteArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<DeleteUserV1UserUserIdDeleteResponse, TError, UseDeleteUserV1UserUserIdDeleteVariables>(
    client,
    {
      options: {
        ...options,
        mutationKey: MUTATION_KEY,
      },
      endpoint: deleteUserV1UserUserIdDelete,
    },
  );
}
