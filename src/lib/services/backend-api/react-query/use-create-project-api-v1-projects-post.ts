import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { CreateProjectApiV1ProjectsPostParams, CreateProjectApiV1ProjectsPostResponse } from '../operations';
import { createProjectApiV1ProjectsPost } from '../operations';

export type UseCreateProjectApiV1ProjectsPostVariables = Omit<CreateProjectApiV1ProjectsPostParams, 'options'>;

export type UseCreateProjectApiV1ProjectsPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<CreateProjectApiV1ProjectsPostResponse, TError, UseCreateProjectApiV1ProjectsPostVariables>,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createProjectApiV1ProjectsPost'] as const;

export function useCreateProjectApiV1ProjectsPost<TError = unknown>(
  client: Fetcher,
  args: UseCreateProjectApiV1ProjectsPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<CreateProjectApiV1ProjectsPostResponse, TError, UseCreateProjectApiV1ProjectsPostVariables>(
    client,
    {
      options: {
        ...options,
        mutationKey: MUTATION_KEY,
      },
      endpoint: createProjectApiV1ProjectsPost,
    },
  );
}
