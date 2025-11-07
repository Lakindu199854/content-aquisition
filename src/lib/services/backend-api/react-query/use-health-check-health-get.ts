import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { HealthCheckHealthGetParams, HealthCheckHealthGetResponse } from '../operations';
import { healthCheckHealthGet } from '../operations';

export type UseHealthCheckHealthGetParams = Omit<HealthCheckHealthGetParams, 'options'>;

export type UseHealthCheckHealthGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<HealthCheckHealthGetResponse, TError, TData, UseHealthCheckHealthGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['healthCheckHealthGet'] as const;

export function useHealthCheckHealthGetQueryKey(params?: UseHealthCheckHealthGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useHealthCheckHealthGet<TData = HealthCheckHealthGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseHealthCheckHealthGetArgs<TData, TError>,
) {
  return useFetcherQuery<HealthCheckHealthGetResponse, TError, TData, UseHealthCheckHealthGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: healthCheckHealthGet,
  });
}
