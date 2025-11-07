import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetApiInfoV1InfoGetParams, GetApiInfoV1InfoGetResponse } from '../operations';
import { getApiInfoV1InfoGet } from '../operations';

export type UseGetApiInfoV1InfoGetParams = Omit<GetApiInfoV1InfoGetParams, 'options'>;

export type UseGetApiInfoV1InfoGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetApiInfoV1InfoGetResponse, TError, TData, UseGetApiInfoV1InfoGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getApiInfoV1InfoGet'] as const;

export function useGetApiInfoV1InfoGetQueryKey(params?: UseGetApiInfoV1InfoGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetApiInfoV1InfoGet<TData = GetApiInfoV1InfoGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetApiInfoV1InfoGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetApiInfoV1InfoGetResponse, TError, TData, UseGetApiInfoV1InfoGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getApiInfoV1InfoGet,
  });
}
