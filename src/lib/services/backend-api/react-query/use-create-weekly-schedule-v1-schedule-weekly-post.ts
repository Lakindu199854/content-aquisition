import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  CreateWeeklyScheduleV1ScheduleWeeklyPostParams,
  CreateWeeklyScheduleV1ScheduleWeeklyPostResponse,
} from '../operations';
import { createWeeklyScheduleV1ScheduleWeeklyPost } from '../operations';

export type UseCreateWeeklyScheduleV1ScheduleWeeklyPostVariables = Omit<
  CreateWeeklyScheduleV1ScheduleWeeklyPostParams,
  'options'
>;

export type UseCreateWeeklyScheduleV1ScheduleWeeklyPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      CreateWeeklyScheduleV1ScheduleWeeklyPostResponse,
      TError,
      UseCreateWeeklyScheduleV1ScheduleWeeklyPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createWeeklyScheduleV1ScheduleWeeklyPost'] as const;

export function useCreateWeeklyScheduleV1ScheduleWeeklyPost<TError = unknown>(
  client: Fetcher,
  args: UseCreateWeeklyScheduleV1ScheduleWeeklyPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    CreateWeeklyScheduleV1ScheduleWeeklyPostResponse,
    TError,
    UseCreateWeeklyScheduleV1ScheduleWeeklyPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createWeeklyScheduleV1ScheduleWeeklyPost,
  });
}
