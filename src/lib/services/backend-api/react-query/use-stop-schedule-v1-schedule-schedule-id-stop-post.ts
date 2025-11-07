import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  StopScheduleV1ScheduleScheduleIdStopPostParams,
  StopScheduleV1ScheduleScheduleIdStopPostResponse,
} from '../operations';
import { stopScheduleV1ScheduleScheduleIdStopPost } from '../operations';

export type UseStopScheduleV1ScheduleScheduleIdStopPostVariables = Omit<
  StopScheduleV1ScheduleScheduleIdStopPostParams,
  'options'
>;

export type UseStopScheduleV1ScheduleScheduleIdStopPostArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      StopScheduleV1ScheduleScheduleIdStopPostResponse,
      TError,
      UseStopScheduleV1ScheduleScheduleIdStopPostVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['stopScheduleV1ScheduleScheduleIdStopPost'] as const;

export function useStopScheduleV1ScheduleScheduleIdStopPost<TError = unknown>(
  client: Fetcher,
  args: UseStopScheduleV1ScheduleScheduleIdStopPostArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    StopScheduleV1ScheduleScheduleIdStopPostResponse,
    TError,
    UseStopScheduleV1ScheduleScheduleIdStopPostVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: stopScheduleV1ScheduleScheduleIdStopPost,
  });
}
