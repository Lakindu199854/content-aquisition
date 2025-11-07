import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { ListProjectsApiV1ProjectsGetParams, ListProjectsApiV1ProjectsGetResponse } from '../operations';
import { listProjectsApiV1ProjectsGet } from '../operations';

export type UseListProjectsApiV1ProjectsGetParams = Omit<ListProjectsApiV1ProjectsGetParams, 'options'>;

export type UseListProjectsApiV1ProjectsGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<ListProjectsApiV1ProjectsGetResponse, TError, TData, UseListProjectsApiV1ProjectsGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['listProjectsApiV1ProjectsGet'] as const;

export function useListProjectsApiV1ProjectsGetQueryKey(params?: UseListProjectsApiV1ProjectsGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useListProjectsApiV1ProjectsGet<TData = ListProjectsApiV1ProjectsGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseListProjectsApiV1ProjectsGetArgs<TData, TError>,
) {
  return useFetcherQuery<ListProjectsApiV1ProjectsGetResponse, TError, TData, UseListProjectsApiV1ProjectsGetParams>(
    client,
    {
      ...args,
      queryKey: QUERY_KEY,
      endpoint: listProjectsApiV1ProjectsGet,
    },
  );
}
