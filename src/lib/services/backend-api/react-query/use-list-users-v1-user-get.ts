import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { ListUsersV1UserGetParams, ListUsersV1UserGetResponse } from '../operations';
import { listUsersV1UserGet } from '../operations';

export type UseListUsersV1UserGetParams = Omit<ListUsersV1UserGetParams, 'options'>;

export type UseListUsersV1UserGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<ListUsersV1UserGetResponse, TError, TData, UseListUsersV1UserGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['listUsersV1UserGet'] as const;

export function useListUsersV1UserGetQueryKey(params?: UseListUsersV1UserGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useListUsersV1UserGet<TData = ListUsersV1UserGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseListUsersV1UserGetArgs<TData, TError>,
) {
  return useFetcherQuery<ListUsersV1UserGetResponse, TError, TData, UseListUsersV1UserGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: listUsersV1UserGet,
  });
}
