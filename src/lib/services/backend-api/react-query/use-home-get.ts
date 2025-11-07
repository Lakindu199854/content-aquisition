import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { HomeGetParams, HomeGetResponse } from '../operations';
import { homeGet } from '../operations';

export type UseHomeGetParams = Omit<HomeGetParams, 'options'>;

export type UseHomeGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<HomeGetResponse, TError, TData, UseHomeGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['homeGet'] as const;

export function useHomeGetQueryKey(params?: UseHomeGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useHomeGet<TData = HomeGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseHomeGetArgs<TData, TError>,
) {
  return useFetcherQuery<HomeGetResponse, TError, TData, UseHomeGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: homeGet,
  });
}
