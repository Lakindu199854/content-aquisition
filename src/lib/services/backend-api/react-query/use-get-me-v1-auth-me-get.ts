import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetMeV1AuthMeGetParams, GetMeV1AuthMeGetResponse } from '../operations';
import { getMeV1AuthMeGet } from '../operations';

export type UseGetMeV1AuthMeGetParams = Omit<GetMeV1AuthMeGetParams, 'options'>;

export type UseGetMeV1AuthMeGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<GetMeV1AuthMeGetResponse, TError, TData, UseGetMeV1AuthMeGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getMeV1AuthMeGet'] as const;

export function useGetMeV1AuthMeGetQueryKey(params?: UseGetMeV1AuthMeGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetMeV1AuthMeGet<TData = GetMeV1AuthMeGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetMeV1AuthMeGetArgs<TData, TError>,
) {
  return useFetcherQuery<GetMeV1AuthMeGetResponse, TError, TData, UseGetMeV1AuthMeGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getMeV1AuthMeGet,
  });
}
