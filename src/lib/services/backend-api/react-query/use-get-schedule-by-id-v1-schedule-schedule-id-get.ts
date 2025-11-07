import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  GetScheduleByIdV1ScheduleScheduleIdGetParams,
  GetScheduleByIdV1ScheduleScheduleIdGetResponse,
} from '../operations';
import { getScheduleByIdV1ScheduleScheduleIdGet } from '../operations';

export type UseGetScheduleByIdV1ScheduleScheduleIdGetParams = Omit<
  GetScheduleByIdV1ScheduleScheduleIdGetParams,
  'options'
>;

export type UseGetScheduleByIdV1ScheduleScheduleIdGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetScheduleByIdV1ScheduleScheduleIdGetResponse,
    TError,
    TData,
    UseGetScheduleByIdV1ScheduleScheduleIdGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getScheduleByIdV1ScheduleScheduleIdGet'] as const;

export function useGetScheduleByIdV1ScheduleScheduleIdGetQueryKey(
  params?: UseGetScheduleByIdV1ScheduleScheduleIdGetParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetScheduleByIdV1ScheduleScheduleIdGet<
  TData = GetScheduleByIdV1ScheduleScheduleIdGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetScheduleByIdV1ScheduleScheduleIdGetArgs<TData, TError>) {
  return useFetcherQuery<
    GetScheduleByIdV1ScheduleScheduleIdGetResponse,
    TError,
    TData,
    UseGetScheduleByIdV1ScheduleScheduleIdGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getScheduleByIdV1ScheduleScheduleIdGet,
  });
}
