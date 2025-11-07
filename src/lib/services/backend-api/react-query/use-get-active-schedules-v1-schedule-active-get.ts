import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  GetActiveSchedulesV1ScheduleActiveGetParams,
  GetActiveSchedulesV1ScheduleActiveGetResponse,
} from '../operations';
import { getActiveSchedulesV1ScheduleActiveGet } from '../operations';

export type UseGetActiveSchedulesV1ScheduleActiveGetParams = Omit<
  GetActiveSchedulesV1ScheduleActiveGetParams,
  'options'
>;

export type UseGetActiveSchedulesV1ScheduleActiveGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetActiveSchedulesV1ScheduleActiveGetResponse,
    TError,
    TData,
    UseGetActiveSchedulesV1ScheduleActiveGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getActiveSchedulesV1ScheduleActiveGet'] as const;

export function useGetActiveSchedulesV1ScheduleActiveGetQueryKey(
  params?: UseGetActiveSchedulesV1ScheduleActiveGetParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetActiveSchedulesV1ScheduleActiveGet<
  TData = GetActiveSchedulesV1ScheduleActiveGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetActiveSchedulesV1ScheduleActiveGetArgs<TData, TError>) {
  return useFetcherQuery<
    GetActiveSchedulesV1ScheduleActiveGetResponse,
    TError,
    TData,
    UseGetActiveSchedulesV1ScheduleActiveGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getActiveSchedulesV1ScheduleActiveGet,
  });
}
