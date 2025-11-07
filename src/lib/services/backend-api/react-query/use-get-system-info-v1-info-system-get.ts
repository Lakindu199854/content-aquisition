import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetSystemInfoV1InfoSystemGetParams, GetSystemInfoV1InfoSystemGetResponse } from '../operations';
import { getSystemInfoV1InfoSystemGet } from '../operations';

export type UseGetSystemInfoV1InfoSystemGetParams = Omit<GetSystemInfoV1InfoSystemGetParams, 'options'>;

export type UseGetSystemInfoV1InfoSystemGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetSystemInfoV1InfoSystemGetResponse, TError, TData, UseGetSystemInfoV1InfoSystemGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getSystemInfoV1InfoSystemGet'] as const;

export function useGetSystemInfoV1InfoSystemGetQueryKey(params?: UseGetSystemInfoV1InfoSystemGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetSystemInfoV1InfoSystemGet<TData = GetSystemInfoV1InfoSystemGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetSystemInfoV1InfoSystemGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetSystemInfoV1InfoSystemGetResponse, TError, TData, UseGetSystemInfoV1InfoSystemGetParams>(
    client,
    {
      ...args,
      queryKey: QUERY_KEY,
      endpoint: getSystemInfoV1InfoSystemGet,
    },
  );
}
