import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  UpdateScheduleV1ScheduleScheduleIdPutParams,
  UpdateScheduleV1ScheduleScheduleIdPutResponse,
} from '../operations';
import { updateScheduleV1ScheduleScheduleIdPut } from '../operations';

export type UseUpdateScheduleV1ScheduleScheduleIdPutVariables = Omit<
  UpdateScheduleV1ScheduleScheduleIdPutParams,
  'options'
>;

export type UseUpdateScheduleV1ScheduleScheduleIdPutArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      UpdateScheduleV1ScheduleScheduleIdPutResponse,
      TError,
      UseUpdateScheduleV1ScheduleScheduleIdPutVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['updateScheduleV1ScheduleScheduleIdPut'] as const;

export function useUpdateScheduleV1ScheduleScheduleIdPut<TError = unknown>(
  client: Fetcher,
  args: UseUpdateScheduleV1ScheduleScheduleIdPutArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UpdateScheduleV1ScheduleScheduleIdPutResponse,
    TError,
    UseUpdateScheduleV1ScheduleScheduleIdPutVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: updateScheduleV1ScheduleScheduleIdPut,
  });
}
