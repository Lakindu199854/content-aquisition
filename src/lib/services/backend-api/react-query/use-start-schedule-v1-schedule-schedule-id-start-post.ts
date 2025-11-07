import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  StartScheduleV1ScheduleScheduleIdStartPostParams,
  StartScheduleV1ScheduleScheduleIdStartPostResponse,
} from '../operations';
import { startScheduleV1ScheduleScheduleIdStartPost } from '../operations';

export type UseStartScheduleV1ScheduleScheduleIdStartPostVariables = Omit<
  StartScheduleV1ScheduleScheduleIdStartPostParams,
  'options'
>;

export type UseStartScheduleV1ScheduleScheduleIdStartPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      StartScheduleV1ScheduleScheduleIdStartPostResponse,
      TError,
      UseStartScheduleV1ScheduleScheduleIdStartPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['startScheduleV1ScheduleScheduleIdStartPost'] as const;

export function useStartScheduleV1ScheduleScheduleIdStartPost<TError = unknown>(
  client: Fetcher,
  args: UseStartScheduleV1ScheduleScheduleIdStartPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    StartScheduleV1ScheduleScheduleIdStartPostResponse,
    TError,
    UseStartScheduleV1ScheduleScheduleIdStartPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: startScheduleV1ScheduleScheduleIdStartPost,
  });
}
