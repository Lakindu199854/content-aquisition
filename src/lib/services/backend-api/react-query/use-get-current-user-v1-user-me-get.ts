import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetCurrentUserV1UserMeGetParams, GetCurrentUserV1UserMeGetResponse } from '../operations';
import { getCurrentUserV1UserMeGet } from '../operations';

export type UseGetCurrentUserV1UserMeGetParams = Omit<GetCurrentUserV1UserMeGetParams, 'options'>;

export type UseGetCurrentUserV1UserMeGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetCurrentUserV1UserMeGetResponse, TError, TData, UseGetCurrentUserV1UserMeGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getCurrentUserV1UserMeGet'] as const;

export function useGetCurrentUserV1UserMeGetQueryKey(params?: UseGetCurrentUserV1UserMeGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetCurrentUserV1UserMeGet<TData = GetCurrentUserV1UserMeGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetCurrentUserV1UserMeGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetCurrentUserV1UserMeGetResponse, TError, TData, UseGetCurrentUserV1UserMeGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getCurrentUserV1UserMeGet,
  });
}
