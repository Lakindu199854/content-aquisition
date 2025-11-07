import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { ListSchedulesV1ScheduleGetParams, ListSchedulesV1ScheduleGetResponse } from '../operations';
import { listSchedulesV1ScheduleGet } from '../operations';

export type UseListSchedulesV1ScheduleGetParams = Omit<ListSchedulesV1ScheduleGetParams, 'options'>;

export type UseListSchedulesV1ScheduleGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<ListSchedulesV1ScheduleGetResponse, TError, TData, UseListSchedulesV1ScheduleGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['listSchedulesV1ScheduleGet'] as const;

export function useListSchedulesV1ScheduleGetQueryKey(params?: UseListSchedulesV1ScheduleGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useListSchedulesV1ScheduleGet<TData = ListSchedulesV1ScheduleGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseListSchedulesV1ScheduleGetArgs<TData, TError>,
) {
  return useFetcherQuery<ListSchedulesV1ScheduleGetResponse, TError, TData, UseListSchedulesV1ScheduleGetParams>(
    client,
    {
      ...args,
      queryKey: QUERY_KEY,
      endpoint: listSchedulesV1ScheduleGet,
    },
  );
}
