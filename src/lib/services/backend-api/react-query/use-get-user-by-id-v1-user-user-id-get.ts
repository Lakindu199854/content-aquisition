import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetUserByIdV1UserUserIdGetParams, GetUserByIdV1UserUserIdGetResponse } from '../operations';
import { getUserByIdV1UserUserIdGet } from '../operations';

export type UseGetUserByIdV1UserUserIdGetParams = Omit<GetUserByIdV1UserUserIdGetParams, 'options'>;

export type UseGetUserByIdV1UserUserIdGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetUserByIdV1UserUserIdGetResponse, TError, TData, UseGetUserByIdV1UserUserIdGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getUserByIdV1UserUserIdGet'] as const;

export function useGetUserByIdV1UserUserIdGetQueryKey(params?: UseGetUserByIdV1UserUserIdGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetUserByIdV1UserUserIdGet<TData = GetUserByIdV1UserUserIdGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetUserByIdV1UserUserIdGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetUserByIdV1UserUserIdGetResponse, TError, TData, UseGetUserByIdV1UserUserIdGetParams>(
    client,
    {
      ...args,
      queryKey: QUERY_KEY,
      endpoint: getUserByIdV1UserUserIdGet,
    },
  );
}
