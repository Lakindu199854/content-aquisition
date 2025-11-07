import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { HealthCheckV1InfoHealthGetParams, HealthCheckV1InfoHealthGetResponse } from '../operations';
import { healthCheckV1InfoHealthGet } from '../operations';

export type UseHealthCheckV1InfoHealthGetParams = Omit<HealthCheckV1InfoHealthGetParams, 'options'>;

export type UseHealthCheckV1InfoHealthGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<HealthCheckV1InfoHealthGetResponse, TError, TData, UseHealthCheckV1InfoHealthGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['healthCheckV1InfoHealthGet'] as const;

export function useHealthCheckV1InfoHealthGetQueryKey(params?: UseHealthCheckV1InfoHealthGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useHealthCheckV1InfoHealthGet<TData = HealthCheckV1InfoHealthGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseHealthCheckV1InfoHealthGetArgs<TData, TError>,
) {
  return useFetcherQuery<HealthCheckV1InfoHealthGetResponse, TError, TData, UseHealthCheckV1InfoHealthGetParams>(
    client,
    {
      ...args,
      queryKey: QUERY_KEY,
      endpoint: healthCheckV1InfoHealthGet,
    },
  );
}
