import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  CreateDailyScheduleV1ScheduleDailyPostParams,
  CreateDailyScheduleV1ScheduleDailyPostResponse,
} from '../operations';
import { createDailyScheduleV1ScheduleDailyPost } from '../operations';

export type UseCreateDailyScheduleV1ScheduleDailyPostVariables = Omit<
  CreateDailyScheduleV1ScheduleDailyPostParams,
  'options'
>;

export type UseCreateDailyScheduleV1ScheduleDailyPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      CreateDailyScheduleV1ScheduleDailyPostResponse,
      TError,
      UseCreateDailyScheduleV1ScheduleDailyPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createDailyScheduleV1ScheduleDailyPost'] as const;

export function useCreateDailyScheduleV1ScheduleDailyPost<TError = unknown>(
  client: Fetcher,
  args: UseCreateDailyScheduleV1ScheduleDailyPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    CreateDailyScheduleV1ScheduleDailyPostResponse,
    TError,
    UseCreateDailyScheduleV1ScheduleDailyPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createDailyScheduleV1ScheduleDailyPost,
  });
}
