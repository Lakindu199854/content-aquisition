import type { Fetcher } from '@straw-hat/fetcher';
import { useFetcherMutation } from '@straw-hat/react-query-fetcher';
import type { UseMutationOptions } from '@tanstack/react-query';
import type {
  DeleteScheduleV1ScheduleScheduleIdDeleteParams,
  DeleteScheduleV1ScheduleScheduleIdDeleteResponse,
} from '../operations';
import { deleteScheduleV1ScheduleScheduleIdDelete } from '../operations';

export type UseDeleteScheduleV1ScheduleScheduleIdDeleteVariables = Omit<
  DeleteScheduleV1ScheduleScheduleIdDeleteParams,
  'options'
>;

export type UseDeleteScheduleV1ScheduleScheduleIdDeleteArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      DeleteScheduleV1ScheduleScheduleIdDeleteResponse,
      TError,
      UseDeleteScheduleV1ScheduleScheduleIdDeleteVariables
    >,
    'mutationKey'
  >;
};

const MUTATION_KEY = ['deleteScheduleV1ScheduleScheduleIdDelete'] as const;

export function useDeleteScheduleV1ScheduleScheduleIdDelete<TError = unknown>(
  client: Fetcher,
  args: UseDeleteScheduleV1ScheduleScheduleIdDeleteArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    DeleteScheduleV1ScheduleScheduleIdDeleteResponse,
    TError,
    UseDeleteScheduleV1ScheduleScheduleIdDeleteVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: deleteScheduleV1ScheduleScheduleIdDelete,
  });
}
