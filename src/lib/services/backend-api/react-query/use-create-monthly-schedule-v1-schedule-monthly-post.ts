import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  CreateMonthlyScheduleV1ScheduleMonthlyPostParams,
  CreateMonthlyScheduleV1ScheduleMonthlyPostResponse,
} from '../operations';
import { createMonthlyScheduleV1ScheduleMonthlyPost } from '../operations';

export type UseCreateMonthlyScheduleV1ScheduleMonthlyPostVariables = Omit<
  CreateMonthlyScheduleV1ScheduleMonthlyPostParams,
  'options'
>;

export type UseCreateMonthlyScheduleV1ScheduleMonthlyPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      CreateMonthlyScheduleV1ScheduleMonthlyPostResponse,
      TError,
      UseCreateMonthlyScheduleV1ScheduleMonthlyPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['createMonthlyScheduleV1ScheduleMonthlyPost'] as const;

export function useCreateMonthlyScheduleV1ScheduleMonthlyPost<TError = unknown>(
  client: Fetcher,
  args: UseCreateMonthlyScheduleV1ScheduleMonthlyPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    CreateMonthlyScheduleV1ScheduleMonthlyPostResponse,
    TError,
    UseCreateMonthlyScheduleV1ScheduleMonthlyPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: createMonthlyScheduleV1ScheduleMonthlyPost,
  });
}
