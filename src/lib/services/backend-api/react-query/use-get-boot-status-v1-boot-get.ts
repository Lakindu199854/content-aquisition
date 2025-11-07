import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetBootStatusV1BootGetParams, GetBootStatusV1BootGetResponse } from '../operations';
import { getBootStatusV1BootGet } from '../operations';

export type UseGetBootStatusV1BootGetParams = Omit<GetBootStatusV1BootGetParams, 'options'>;

export type UseGetBootStatusV1BootGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetBootStatusV1BootGetResponse, TError, TData, UseGetBootStatusV1BootGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getBootStatusV1BootGet'] as const;

export function useGetBootStatusV1BootGetQueryKey(params?: UseGetBootStatusV1BootGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetBootStatusV1BootGet<TData = GetBootStatusV1BootGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetBootStatusV1BootGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetBootStatusV1BootGetResponse, TError, TData, UseGetBootStatusV1BootGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getBootStatusV1BootGet,
  });
}
